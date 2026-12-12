const supabase = require("../config/supabaseClient");
const { db } = require("../config/db");

// Đã gỡ 3 bài viết mẫu do AI tạo (sao lưu trên Google Drive: ChampaWeb_AI_Backup).
const INITIAL_POSTS = [];

class PostService {
  constructor() {
    this.isSupabaseConfigured =
      Boolean(process.env.SUPABASE_URL) &&
      !process.env.SUPABASE_URL.includes("placeholder-project") &&
      Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY) &&
      !String(process.env.SUPABASE_ANON_KEY).includes("placeholder");

    // In-memory posts cache/store for fast dev testing
    this.mockPosts = new Map();
    INITIAL_POSTS.forEach((post) => {
      this.mockPosts.set(post.id, { ...post });
    });
  }

  // 1. Lấy danh sách bài viết công khai (chỉ bài 'published')
  async getPublishedPosts({ mainCategory = "all", category = "all", search = "", limit = 20, page = 1 } = {}) {
    if (db) {
      try {
        let query = db("blog_articles")
          .where(function () {
            this.where("is_published", true).orWhere("status", "published");
          });

        if (mainCategory && mainCategory !== "all") {
          query = query.where("main_category", mainCategory);
        }
        if (category && category !== "all") {
          query = query.where("category_id", category);
        }
        if (search && search.trim()) {
          const q = `%${search.trim()}%`;
          query = query.where(function () {
            this.where("title", "ilike", q)
              .orWhere("summary", "ilike", q)
              .orWhere("field_location", "ilike", q);
          });
        }

        const countRes = await query.clone().count("id as count").first();
        const total = parseInt(countRes?.count || "0", 10);

        const rows = await query
          .orderBy("created_at", "desc")
          .limit(limit)
          .offset((page - 1) * limit);

        if (rows.length > 0 || total > 0) {
          return {
            posts: rows.map(this._mapDbArticleToModel),
            total,
            page,
            limit,
          };
        }
      } catch (err) {
        console.warn("Lỗi đọc posts từ DB, dùng fallback:", err.message);
      }
    }

    if (this.isSupabaseConfigured) {
      let query = supabase
        .from("posts")
        .select("*")
        .eq("status", "published")
        .order("published_at", { ascending: false });

      if (mainCategory && mainCategory !== "all") {
        query = query.eq("main_category", mainCategory);
      }
      if (category && category !== "all") {
        query = query.eq("category", category);
      }
      if (search) {
        query = query.ilike("title", `%${search}%`);
      }

      const from = (page - 1) * limit;
      const to = from + limit - 1;
      const { data, error, count } = await query.range(from, to);

      if (!error && data) {
        return {
          posts: data.map(this._mapDbPostToModel),
          total: count || data.length,
          page,
          limit,
        };
      }
    }

    // Dev In-memory fallback
    let list = Array.from(this.mockPosts.values()).filter((p) => p.status === "published");

    if (mainCategory && mainCategory !== "all") {
      list = list.filter((p) => p.mainCategory === mainCategory);
    }
    if (category && category !== "all") {
      list = list.filter((p) => p.category === category);
    }
    if (search && search.trim()) {
      const q = search.toLowerCase().trim();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q) ||
          p.fieldLocation.toLowerCase().includes(q)
      );
    }

    list.sort((a, b) => new Date(b.publishedAt || b.createdAt) - new Date(a.publishedAt || a.createdAt));

    const total = list.length;
    const startIndex = (page - 1) * limit;
    const paginated = list.slice(startIndex, startIndex + limit);

    return {
      posts: paginated,
      total,
      page,
      limit,
    };
  }

  // 1.5 Lấy danh mục bài viết kèm số lượng bài đã xuất bản từ DB
  async getPublishedCategories() {
    if (!db) return [];
    const rows = await db("blog_categories as c")
      .leftJoin("blog_articles as a", function () {
        this.on("a.category_id", "=", "c.id").andOn(function () {
          this.onVal("a.is_published", "=", true).orOnVal("a.status", "=", "published");
        });
      })
      .select("c.id", "c.label", "c.description", "c.main_category", "c.display_order")
      .count("a.id as count")
      .groupBy("c.id")
      .orderBy("c.display_order", "asc");

    return rows.map((r) => ({
      id: r.id,
      label: r.label,
      description: r.description || "",
      mainCategory: r.main_category,
      count: parseInt(r.count || "0", 10),
    }));
  }

  // 2. Lấy chi tiết bài viết theo Slug (công khai)
  async getPostBySlug(slug) {
    if (!slug) return null;

    if (db) {
      try {
        const row = await db("blog_articles")
          .where("slug", slug)
          .where(function () {
            this.where("is_published", true).orWhere("status", "published");
          })
          .first();

        if (row) {
          await db("blog_articles").where("id", row.id).increment("views_count", 1);
          return this._mapDbArticleToModel({ ...row, views_count: (row.views_count || 0) + 1 });
        }
      } catch (err) {
        console.warn("Lỗi đọc post detail từ DB, dùng fallback:", err.message);
      }
    }

    if (this.isSupabaseConfigured) {
      const { data, error } = await supabase
        .from("posts")
        .select("*")
        .eq("slug", slug)
        .eq("status", "published")
        .maybeSingle();

      if (!error && data) {
        // Tăng lượt xem bất đồng bộ
        supabase.rpc("increment_post_views", { post_slug: slug }).catch(() => {});
        return this._mapDbPostToModel(data);
      }
    }

    // Dev In-memory fallback
    for (const post of this.mockPosts.values()) {
      if (post.slug === slug && post.status === "published") {
        post.viewsCount = (post.viewsCount || 0) + 1;
        return { ...post };
      }
    }

    return null;
  }

  // 3. Quản trị: Lấy toàn bộ bài viết (kể cả draft)
  async getAllPostsForAdmin({ status = "all", search = "" } = {}) {
    if (this.isSupabaseConfigured) {
      let query = supabase.from("posts").select("*").order("created_at", { ascending: false });

      if (status && status !== "all") {
        query = query.eq("status", status);
      }
      if (search) {
        query = query.ilike("title", `%${search}%`);
      }

      const { data, error } = await query;
      if (!error && data) {
        return data.map(this._mapDbPostToModel);
      }
    }

    // Dev In-memory fallback
    let list = Array.from(this.mockPosts.values());
    if (status && status !== "all") {
      list = list.filter((p) => p.status === status);
    }
    if (search && search.trim()) {
      const q = search.toLowerCase().trim();
      list = list.filter((p) => p.title.toLowerCase().includes(q) || p.slug.toLowerCase().includes(q));
    }
    list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    return list;
  }

  // 4. Quản trị: Tạo bài viết mới (Chỉ Admin)
  async createPost(postData, authorUser) {
    if (!postData.title || !postData.title.trim()) {
      throw new Error("Tiêu đề bài viết không được để trống!");
    }

    const slug = postData.slug && postData.slug.trim()
      ? this._slugify(postData.slug)
      : this._slugify(postData.title);

    // Kiểm tra trùng lặp slug
    const isSlugTaken = Array.from(this.mockPosts.values()).some((p) => p.slug === slug);
    const finalSlug = isSlugTaken ? `${slug}-${Date.now().toString().slice(-4)}` : slug;

    const newPost = {
      id: `post-${Date.now()}`,
      title: postData.title.trim(),
      slug: finalSlug,
      excerpt: postData.excerpt?.trim() || postData.content?.slice(0, 160) || "",
      content: postData.content || "",
      coverImage: postData.coverImage || null,
      mainCategory: postData.mainCategory || "van-hoa",
      category: postData.category || "craft",
      badge: postData.badge || "Khảo Cứu Di Sản",
      badgeClass: postData.badgeClass || "bg-primary/10 text-primary border-primary/20",
      fieldLocation: postData.fieldLocation || "Panduranga - Ninh Thuận",
      readTime: postData.readTime || this._calculateReadTime(postData.content),
      authorId: authorUser?.id || "usr-admin-001",
      authorName: postData.authorName || authorUser?.fullName || "Ban Quản Trị Di Sản",
      status: postData.status === "draft" ? "draft" : "published",
      viewsCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      publishedAt: postData.status === "published" ? new Date().toISOString() : null,
    };

    if (this.isSupabaseConfigured) {
      const dbPayload = this._mapModelToDbPost(newPost);
      const { data, error } = await supabase.from("posts").insert(dbPayload).select().single();
      if (!error && data) {
        const created = this._mapDbPostToModel(data);
        this.mockPosts.set(created.id, created);
        return created;
      }
    }

    this.mockPosts.set(newPost.id, newPost);
    return newPost;
  }

  // 5. Quản trị: Cập nhật bài viết (Chỉ Admin)
  async updatePost(id, postData, authorUser) {
    const existing = this.mockPosts.get(id);
    if (!existing) {
      const err = new Error("Không tìm thấy bài viết cần chỉnh sửa!");
      err.status = 404;
      throw err;
    }

    let slug = existing.slug;
    if (postData.slug && postData.slug.trim()) {
      slug = this._slugify(postData.slug);
    }

    const updated = {
      ...existing,
      ...postData,
      id: existing.id,
      slug,
      updatedAt: new Date().toISOString(),
      publishedAt:
        postData.status === "published" && !existing.publishedAt
          ? new Date().toISOString()
          : existing.publishedAt,
    };

    if (this.isSupabaseConfigured) {
      const dbPayload = this._mapModelToDbPost(updated);
      await supabase.from("posts").update(dbPayload).eq("id", id);
    }

    this.mockPosts.set(id, updated);
    return updated;
  }

  // 6. Quản trị: Xóa bài viết (Chỉ Admin)
  async deletePost(id) {
    if (!this.mockPosts.has(id)) {
      const err = new Error("Không tìm thấy bài viết cần xóa!");
      err.status = 404;
      throw err;
    }

    if (this.isSupabaseConfigured) {
      await supabase.from("posts").delete().eq("id", id);
    }

    this.mockPosts.delete(id);
    return { success: true, message: "Đã xóa bài viết thành công!" };
  }

  // Helpers
  _slugify(str) {
    if (!str) return "";
    return str
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[đĐ]/g, "d")
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");
  }

  _calculateReadTime(text) {
    if (!text) return "3 phút đọc";
    const words = text.trim().split(/\s+/).length;
    const minutes = Math.max(1, Math.ceil(words / 200));
    return `${minutes} phút đọc`;
  }

  _mapDbArticleToModel(row) {
    return {
      id: row.id,
      title: row.title,
      slug: row.slug,
      excerpt: row.summary || row.excerpt || "",
      content: row.content,
      coverImage: row.featured_image || row.cover_image || "",
      galleryImages: Array.isArray(row.gallery_images) ? row.gallery_images : [],
      tags: Array.isArray(row.tags) ? row.tags : [],
      mainCategory: row.main_category,
      category: row.category_id || row.category || "craft",
      badge: row.badge,
      badgeClass: row.badge_class,
      fieldLocation: row.field_location,
      readTime: row.read_time,
      authorId: row.author_id,
      authorName: row.author_name,
      authorAvatar: row.author_avatar,
      status: row.status || (row.is_published ? "published" : "draft"),
      viewsCount: row.views_count || 0,
      likesCount: row.likes_count || 0,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
      publishedAt: row.created_at,
    };
  }

  _mapDbPostToModel(row) {
    return {
      id: row.id,
      title: row.title,
      slug: row.slug,
      excerpt: row.excerpt,
      content: row.content,
      coverImage: row.cover_image,
      mainCategory: row.main_category,
      category: row.category,
      badge: row.badge,
      badgeClass: row.badge_class,
      fieldLocation: row.field_location,
      readTime: row.read_time,
      authorId: row.author_id,
      authorName: row.author_name,
      status: row.status,
      viewsCount: row.views_count,
      createdAt: row.created_at,
      updatedAt: row.updated_at,
      publishedAt: row.published_at,
    };
  }

  _mapModelToDbPost(model) {
    return {
      title: model.title,
      slug: model.slug,
      excerpt: model.excerpt,
      content: model.content,
      cover_image: model.coverImage,
      main_category: model.mainCategory,
      category: model.category,
      badge: model.badge,
      badge_class: model.badgeClass,
      field_location: model.fieldLocation,
      read_time: model.readTime,
      author_id: model.authorId,
      author_name: model.authorName,
      status: model.status,
      views_count: model.viewsCount || 0,
      published_at: model.publishedAt,
    };
  }
}

module.exports = new PostService();

