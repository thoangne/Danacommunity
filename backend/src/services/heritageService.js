const { db } = require("../config/db");
const cache = require("../config/cache");
const {
  DEFAULT_WAYPOINTS,
  DEFAULT_TESTIMONIALS,
  DEFAULT_TOURS,
} = require("../fixtures/heritageDefaults");

/**
 * HeritageService
 * Tách biệt hoàn toàn mã nguồn khỏi dữ liệu cứng (Decoupled Architecture).
 * Dữ liệu chính thống được lưu trữ trong PostgreSQL và nạp 1 lần qua Seeder.
 * Cung cấp tầng in-memory caching với tag invalidation và zero-regression fallback.
 */
class HeritageService {
  // 1. Lấy danh sách điểm di sản (Waypoints/Stations)
  async getWaypoints() {
    const cacheKey = "heritage:waypoints:all";
    const cached = cache.get(cacheKey);
    if (cached) return cached;

    if (db) {
      try {
        const rows = await db("heritage_waypoints")
          .where("is_active", true)
          .orderBy("order_index", "asc");

        if (rows && rows.length > 0) {
          const formatted = rows.map((r) => ({
            id: r.id,
            slug: r.slug,
            order: r.order_index,
            orderIndex: r.order_index,
            title: r.title,
            shortName: r.short_name,
            ancientName: r.ancient_name || "",
            district: r.district,
            sub: r.sub || "",
            distance: r.distance,
            openHours: r.open_hours,
            badge: r.badge,
            badgeClass: r.badge_class,
            rules: r.rules || "",
            coords: typeof r.coords === "string" ? JSON.parse(r.coords) : r.coords,
            googleMapsUrl: r.google_maps_url,
            image: r.image,
            tagline: r.tagline,
            summary: r.summary,
            paragraphs: typeof r.paragraphs === "string" ? JSON.parse(r.paragraphs) : r.paragraphs,
            highlights: typeof r.highlights === "string" ? JSON.parse(r.highlights) : r.highlights,
          }));
          cache.set(cacheKey, formatted, { ttlMs: 5 * 60 * 1000, tags: ["heritage"] });
          return formatted;
        }
      } catch (err) {
        console.warn("⚠️ [HeritageService] Lỗi DB getWaypoints, dùng fallback:", err.message);
      }
    }

    cache.set(cacheKey, DEFAULT_WAYPOINTS, { ttlMs: 60 * 1000, tags: ["heritage"] });
    return DEFAULT_WAYPOINTS;
  }

  // 2. Lấy chi tiết điểm di sản theo slug
  async getWaypointBySlug(slug) {
    const cacheKey = `heritage:waypoint:${slug}`;
    const cached = cache.get(cacheKey);
    if (cached) return cached;

    if (db) {
      try {
        const row = await db("heritage_waypoints").where("slug", slug).first();
        if (row) {
          const formatted = {
            id: row.id,
            slug: row.slug,
            order: row.order_index,
            title: row.title,
            shortName: row.short_name,
            ancientName: row.ancient_name || "",
            district: row.district,
            sub: row.sub || "",
            distance: row.distance,
            openHours: row.open_hours,
            badge: row.badge,
            badgeClass: row.badge_class,
            rules: row.rules || "",
            coords: typeof row.coords === "string" ? JSON.parse(row.coords) : row.coords,
            googleMapsUrl: row.google_maps_url,
            image: row.image,
            tagline: row.tagline,
            summary: row.summary,
            paragraphs: typeof row.paragraphs === "string" ? JSON.parse(row.paragraphs) : row.paragraphs,
            highlights: typeof row.highlights === "string" ? JSON.parse(row.highlights) : row.highlights,
          };
          cache.set(cacheKey, formatted, { ttlMs: 5 * 60 * 1000, tags: ["heritage"] });
          return formatted;
        }
      } catch (err) {
        console.warn("⚠️ [HeritageService] Lỗi DB getWaypointBySlug:", err.message);
      }
    }

    const fallback = DEFAULT_WAYPOINTS.find((w) => w.slug === slug);
    return fallback || null;
  }

  // 3. Lấy danh sách đánh giá khách hàng (Testimonials)
  async getTestimonials() {
    const cacheKey = "heritage:testimonials:all";
    const cached = cache.get(cacheKey);
    if (cached) return cached;

    if (db) {
      try {
        const rows = await db("testimonials")
          .where("is_active", true)
          .orderBy("display_order", "asc");

        if (rows && rows.length > 0) {
          const formatted = rows.map((r) => ({
            id: r.id,
            slug: r.slug,
            initials: r.initials,
            name: r.author_name,
            origin: r.author_title,
            avatarClass: r.avatar_class,
            content: r.quote,
            rating: r.rating,
          }));
          cache.set(cacheKey, formatted, { ttlMs: 5 * 60 * 1000, tags: ["heritage", "testimonials"] });
          return formatted;
        }
      } catch (err) {
        console.warn("⚠️ [HeritageService] Lỗi DB getTestimonials, dùng fallback:", err.message);
      }
    }

    cache.set(cacheKey, DEFAULT_TESTIMONIALS, { ttlMs: 60 * 1000, tags: ["testimonials"] });
    return DEFAULT_TESTIMONIALS;
  }

  // 4. Lấy danh sách tour du lịch di sản (Tours)
  async getTours() {
    const cacheKey = "heritage:tours:all";
    const cached = cache.get(cacheKey);
    if (cached) return cached;

    if (db) {
      try {
        const rows = await db("tours")
          .where("is_active", true)
          .orderBy("id", "asc");

        if (rows && rows.length > 0) {
          const formatted = rows.map((r) => ({
            id: r.id,
            slug: r.slug,
            badge: r.badge,
            badgeClass: r.badge_class,
            duration: r.duration,
            location: r.location,
            price: r.price,
            adultPrice: r.adult_price,
            childPrice: r.child_price,
            category: r.category,
            rating: String(r.rating || 5.0),
            reviewsCount: String(r.reviews_count || 0),
            title: r.title,
            description: r.description,
            image: r.image,
            chips: typeof r.chips === "string" ? JSON.parse(r.chips) : r.chips || [],
          }));
          cache.set(cacheKey, formatted, { ttlMs: 5 * 60 * 1000, tags: ["tours"] });
          return formatted;
        }
      } catch (err) {
        console.warn("⚠️ [HeritageService] Lỗi DB getTours, dùng fallback:", err.message);
      }
    }

    cache.set(cacheKey, DEFAULT_TOURS, { ttlMs: 60 * 1000, tags: ["tours"] });
    return DEFAULT_TOURS;
  }

  // 5. Lấy chi tiết tour theo slug
  async getTourBySlug(slug) {
    const cacheKey = `heritage:tour:${slug}`;
    const cached = cache.get(cacheKey);
    if (cached) return cached;

    if (db) {
      try {
        const r = await db("tours").where("slug", slug).first();
        if (r) {
          const formatted = {
            id: r.id,
            slug: r.slug,
            badge: r.badge,
            badgeClass: r.badge_class,
            duration: r.duration,
            location: r.location,
            price: r.price,
            adultPrice: r.adult_price,
            childPrice: r.child_price,
            category: r.category,
            rating: String(r.rating || 5.0),
            reviewsCount: String(r.reviews_count || 0),
            title: r.title,
            description: r.description,
            image: r.image,
            chips: typeof r.chips === "string" ? JSON.parse(r.chips) : r.chips || [],
          };
          cache.set(cacheKey, formatted, { ttlMs: 5 * 60 * 1000, tags: ["tours"] });
          return formatted;
        }
      } catch (err) {
        console.warn("⚠️ [HeritageService] Lỗi DB getTourBySlug:", err.message);
      }
    }

    const fallback = DEFAULT_TOURS.find((t) => t.slug === slug);
    return fallback || null;
  }

  // Xóa cache khi admin thực hiện cập nhật
  invalidateHeritageCache() {
    cache.invalidateTag("heritage");
    cache.invalidateTag("testimonials");
    cache.invalidateTag("tours");
  }
}

module.exports = new HeritageService();
