const { db } = require("../config/db");
const cache = require("../config/cache");

function requireDb() {
  if (!db) {
    const err = new Error("Cơ sở dữ liệu chưa sẵn sàng.");
    err.status = 503;
    throw err;
  }
  return db;
}

function parseJson(val, fallback) {
  if (val === null || val === undefined) return fallback;
  if (typeof val === "string") {
    try {
      return JSON.parse(val);
    } catch {
      return fallback;
    }
  }
  return val;
}

/**
 * HeritageService (DB-Only Single Source of Truth)
 * Đọc trực tiếp từ PostgreSQL (heritage_waypoints, testimonials, tours) với cache TTL ngắn.
 * Không fallback về dữ liệu cứng trong repo: DB trống trả về [] hoặc null.
 */
class HeritageService {
  _mapWaypointRow(r) {
    return {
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
      coords: parseJson(r.coords, []),
      googleMapsUrl: r.google_maps_url || undefined,
      image: r.image || null,
      tagline: r.tagline || "",
      summary: r.summary || "",
      paragraphs: parseJson(r.paragraphs, []),
      highlights: parseJson(r.highlights, []),
    };
  }

  _mapTourRow(r) {
    return {
      id: r.id,
      slug: r.slug,
      badge: r.badge,
      badgeClass: r.badge_class,
      duration: r.duration,
      location: r.location,
      price: r.price,
      adultPrice: r.adult_price ? Number(r.adult_price) : undefined,
      childPrice: r.child_price ? Number(r.child_price) : undefined,
      category: r.category,
      rating: String(r.rating || 5.0),
      reviewsCount: String(r.reviews_count || 0),
      title: r.title,
      description: r.description,
      image: r.image || null,
      chips: parseJson(r.chips, []),
      gallery: parseJson(r.gallery, []),
      uniqueTouches: parseJson(r.unique_touches, []),
      timeline: parseJson(r.timeline, []),
      keeperId: r.keeper_id || null,
    };
  }

  async getWaypoints() {
    const cacheKey = "heritage:waypoints:all";
    const cached = cache.get(cacheKey);
    if (cached) return cached;

    const knex = requireDb();
    const rows = await knex("heritage_waypoints")
      .where("is_active", true)
      .orderBy("order_index", "asc");

    const formatted = rows.map((r) => this._mapWaypointRow(r));
    cache.set(cacheKey, formatted, { ttlMs: 3 * 60 * 1000, tags: ["heritage"] });
    return formatted;
  }

  async getWaypointBySlug(slug) {
    const cacheKey = `heritage:waypoint:${slug}`;
    const cached = cache.get(cacheKey);
    if (cached !== undefined) return cached;

    const knex = requireDb();
    const row = await knex("heritage_waypoints").where("slug", slug).first();
    const formatted = row ? this._mapWaypointRow(row) : null;
    cache.set(cacheKey, formatted, { ttlMs: 3 * 60 * 1000, tags: ["heritage"] });
    return formatted;
  }

  async getTestimonials() {
    const cacheKey = "heritage:testimonials:all";
    const cached = cache.get(cacheKey);
    if (cached) return cached;

    const knex = requireDb();
    const rows = await knex("testimonials")
      .where("is_active", true)
      .orderBy("display_order", "asc");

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
    cache.set(cacheKey, formatted, { ttlMs: 3 * 60 * 1000, tags: ["heritage", "testimonials"] });
    return formatted;
  }

  async getTours() {
    const cacheKey = "heritage:tours:all";
    const cached = cache.get(cacheKey);
    if (cached) return cached;

    const knex = requireDb();
    const rows = await knex("tours")
      .where("is_active", true)
      .orderBy("id", "asc");

    const formatted = rows.map((r) => this._mapTourRow(r));
    cache.set(cacheKey, formatted, { ttlMs: 3 * 60 * 1000, tags: ["tours"] });
    return formatted;
  }

  async getTourBySlug(slug) {
    const cacheKey = `heritage:tour:${slug}`;
    const cached = cache.get(cacheKey);
    if (cached !== undefined) return cached;

    const knex = requireDb();
    const r = await knex("tours").where("slug", slug).first();
    const formatted = r ? this._mapTourRow(r) : null;
    cache.set(cacheKey, formatted, { ttlMs: 3 * 60 * 1000, tags: ["tours"] });
    return formatted;
  }

  invalidateHeritageCache() {
    cache.invalidateTag("heritage");
    cache.invalidateTag("testimonials");
    cache.invalidateTag("tours");
  }
}

module.exports = new HeritageService();
