const supabase = require("../config/supabaseClient");
const { db } = require("../config/db");

class AuthService {
  constructor() {
    this.isSupabaseConfigured =
      Boolean(process.env.SUPABASE_URL) &&
      !process.env.SUPABASE_URL.includes("placeholder-project") &&
      Boolean(
        (process.env.SUPABASE_SERVICE_ROLE_KEY &&
          !String(process.env.SUPABASE_SERVICE_ROLE_KEY).includes("placeholder")) ||
        (process.env.SUPABASE_SECRET_KEY &&
          !String(process.env.SUPABASE_SECRET_KEY).includes("placeholder")) ||
        (process.env.SUPABASE_ANON_KEY &&
          !String(process.env.SUPABASE_ANON_KEY).includes("placeholder"))
      );
  }

  _requireSupabaseAuth() {
    if (!this.isSupabaseConfigured || !supabase) {
      const err = new Error(
        "Hệ thống xác thực Supabase Auth chưa được cấu hình. Vui lòng thiết lập SUPABASE_URL và khóa API trong backend/.env."
      );
      err.status = 503;
      throw err;
    }
  }

  // 1. Đăng ký bằng Email & Mật khẩu (100% qua Supabase Auth)
  async registerUser({ email, password, fullName }) {
    if (!email || !password) {
      throw new Error("Vui lòng cung cấp đầy đủ email và mật khẩu!");
    }

    const cleanEmail = email.toLowerCase().trim();
    this._requireSupabaseAuth();

    let user = null;
    let token = null;

    // Ưu tiên 1: Dùng Supabase Admin API với email_confirm: true (nếu có service_role key)
    if (supabase.auth?.admin?.createUser) {
      try {
        const { data, error } = await supabase.auth.admin.createUser({
          email: cleanEmail,
          password,
          email_confirm: true,
          user_metadata: {
            full_name: fullName || cleanEmail.split("@")[0],
          },
          app_metadata: {
            role: "customer",
          },
        });

        if (!error && data?.user) {
          user = data.user;
        } else if (error) {
          if (
            error.message?.toLowerCase().includes("already") ||
            error.status === 422 ||
            error.code === "email_exists"
          ) {
            const err = new Error("Email này đã được sử dụng. Vui lòng đăng nhập hoặc dùng email khác.");
            err.status = 409;
            throw err;
          }
          console.warn("⚠️ Admin createUser gặp lỗi, thử fallback signUp:", error.message);
        }
      } catch (adminErr) {
        if (adminErr.status === 409) throw adminErr;
        console.warn("⚠️ Không thể gọi admin.createUser:", adminErr.message);
      }
    }

    // Ưu tiên 2: Fallback sang signUp thông thường
    if (!user) {
      const { data, error } = await supabase.auth.signUp({
        email: cleanEmail,
        password,
        options: {
          data: {
            full_name: fullName || cleanEmail.split("@")[0],
          },
        },
      });

      if (error) {
        if (error.message?.includes("rate limit") || error.status === 429) {
          throw new Error(
            "Hệ thống gửi thư đang bận (vượt giới hạn email trong giờ của Supabase). Vui lòng thử lại sau ít phút hoặc đăng nhập."
          );
        }
        if (error.message?.toLowerCase().includes("already") || error.code === "user_already_exists") {
          const err = new Error("Email này đã được sử dụng. Vui lòng đăng nhập hoặc dùng email khác.");
          err.status = 409;
          throw err;
        }
        throw new Error(error.message);
      }

      user = data.user;
      token = data.session?.access_token || null;
    }

    // Đăng nhập tự động lấy access token nếu chưa có
    if (!token && user) {
      const { data: sessionData } = await supabase.auth
        .signInWithPassword({
          email: cleanEmail,
          password,
        })
        .catch(() => ({ data: null }));

      token = sessionData?.session?.access_token || null;
    }

    // Đồng bộ vào bảng public.profiles trong database
    if (db && user) {
      try {
        await db("profiles")
          .insert({
            id: user.id,
            email: user.email,
            full_name: user.user_metadata?.full_name || fullName || cleanEmail.split("@")[0],
            avatar_url: null,
            role: "customer",
            provider: "email",
          })
          .onConflict("id")
          .merge();
      } catch (dbErr) {
        console.warn("⚠️ Lỗi đồng bộ profile sau khi đăng ký:", dbErr.message);
      }
    }

    return {
      user: {
        id: user.id,
        email: user.email,
        fullName: user.user_metadata?.full_name || fullName || "",
        avatarUrl: user.user_metadata?.avatar_url || "",
        provider: "email",
        role: "customer",
      },
      token,
    };
  }

  // 2. Đăng nhập bằng Email & Mật khẩu (100% qua Supabase Auth, không còn mật khẩu cứng)
  async loginUser({ email, password }) {
    if (!email || !password) {
      throw new Error("Vui lòng nhập email và mật khẩu!");
    }

    const cleanEmail = email.toLowerCase().trim();
    this._requireSupabaseAuth();

    const { data, error } = await supabase.auth.signInWithPassword({
      email: cleanEmail,
      password,
    });

    if (!error && data?.user && data?.session) {
      const user = data.user;
      let role = user.app_metadata?.role || "customer";

      if (db) {
        try {
          const profile = await db("profiles")
            .where("id", user.id)
            .orWhere("email", cleanEmail)
            .first();
          if (profile?.role) role = profile.role;
        } catch (_) { }
      }

      return {
        user: {
          id: user.id,
          email: user.email,
          fullName: user.user_metadata?.full_name || user.email.split("@")[0],
          avatarUrl: user.user_metadata?.avatar_url || "",
          provider: "email",
          role,
        },
        token: data.session.access_token,
      };
    }

    if (error?.code === "email_provider_disabled") {
      throw new Error(
        "Tính năng đăng nhập email chưa được bật trên Supabase. Vui lòng bật Email Provider trong Supabase Dashboard."
      );
    }

    const authErr = new Error("Email hoặc mật khẩu không chính xác.");
    authErr.status = 401;
    throw authErr;
  }

  // 3. Xử lý Social OAuth (Google / Facebook)
  async handleOAuthCallback({ provider, token, user }) {
    if (!provider || !["google", "facebook"].includes(provider)) {
      throw new Error("Nhà cung cấp OAuth không hợp lệ!");
    }

    const email = user?.email || `user_${Date.now()}@${provider}.oauth`;
    const fullName = user?.fullName || (provider === "google" ? "Google User" : "Facebook User");
    const avatarUrl = user?.avatarUrl || "";

    return {
      user: {
        id: user?.id || `oauth-${provider}-${Date.now()}`,
        email,
        fullName,
        avatarUrl,
        provider,
        role: "customer",
      },
      token: token || null,
    };
  }

  // 4. Xác minh JWT thật qua Supabase Auth (fail-closed: không nhận token giả)
  async verifyToken(token) {
    if (!token || !this.isSupabaseConfigured || !supabase) return null;

    const {
      data: { user },
      error,
    } = await supabase.auth.getUser(token);
    if (error || !user) return null;

    let role = user.app_metadata?.role || "customer";

    if (db) {
      try {
        const profile = await db("profiles")
          .where("id", user.id)
          .orWhere("email", user.email)
          .first();
        if (profile?.role) role = profile.role;
      } catch (_) { }
    }

    return {
      id: user.id,
      email: user.email,
      fullName: user.user_metadata?.full_name || "",
      avatarUrl: user.user_metadata?.avatar_url || "",
      provider: user.app_metadata?.provider || "email",
      role,
    };
  }
}

module.exports = new AuthService();
