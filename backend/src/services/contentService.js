const { db } = require("../config/db");
const cache = require("../config/cache");
const activityLogService = require("./activityLogService");

function requireDb() {
  if (!db) {
    const err = new Error("Cơ sở dữ liệu chưa sẵn sàng.");
    err.status = 503;
    throw err;
  }
  return db;
}

function slugify(text) {
  return String(text || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120) || `item-${Date.now()}`;
}

function parseJsonField(val, fallback) {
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

function normalizeNullableString(val) {
  if (val === null || val === undefined) return null;
  const trimmed = String(val).trim();
  return trimmed.length > 0 ? trimmed : null;
}

class ContentService {
  // =========================================================================
  // 1. GALLERY PHOTOS (gallery_photos)
  // =========================================================================
  _mapGalleryRow(r) {
    return {
      id: r.id,
      slug: r.slug,
      title: r.title,
      subtitle: r.subtitle || "",
      placement: r.placement,
      category: r.category,
      badge: r.badge || "",
      badgeClass: r.badge_class || "",
      imageUrl: r.image_url || null,
      author: r.author || "",
      location: r.location || "",
      year: r.year || "",
      description: r.description || "",
      curatorNote: r.curator_note || "",
      tags: Array.isArray(r.tags) ? r.tags : [],
      rowGroup: r.row_group || 1,
      displayOrder: r.display_order || 0,
      isActive: Boolean(r.is_active),
      createdAt: r.created_at,
      updatedAt: r.updated_at,
    };
  }

  async getGalleryPhotos({ placement = "all", category = "all", search = "", activeOnly = true } = {}) {
    const cacheKey = `gallery:${placement}:${category}:${search}:${activeOnly}`;
    if (activeOnly && !search) {
      const cached = cache.get(cacheKey);
      if (cached) return cached;
    }

    const knex = requireDb();
    let query = knex("gallery_photos");

    if (activeOnly) {
      query = query.where("is_active", true);
    }
    if (placement && placement !== "all") {
      query = query.where("placement", placement);
    }
    if (category && category !== "all") {
      query = query.where("category", category);
    }
    if (search && search.trim()) {
      const q = `%${search.trim()}%`;
      query = query.where(function () {
        this.where("title", "ilike", q)
          .orWhere("location", "ilike", q)
          .orWhere("author", "ilike", q)
          .orWhere("description", "ilike", q);
      });
    }

    const rows = await query
      .orderBy("row_group", "asc")
      .orderBy("display_order", "asc")
      .orderBy("created_at", "desc");

    const items = rows.map((r) => this._mapGalleryRow(r));
    if (activeOnly && !search) {
      cache.set(cacheKey, items, { ttlMs: 3 * 60 * 1000, tags: ["gallery"] });
    }
    return items;
  }

  async createGalleryPhoto(data, actor) {
    const knex = requireDb();
    if (!data.title || !data.title.trim()) {
      const err = new Error("Tiêu đề hình ảnh không được để trống.");
      err.status = 400;
      throw err;
    }

    const baseSlug = data.slug?.trim() ? slugify(data.slug) : slugify(data.title);
    const existing = await knex("gallery_photos").where("slug", baseSlug).first();
    const finalSlug = existing ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

    const tags = Array.isArray(data.tags)
      ? data.tags.map((t) => String(t).trim()).filter(Boolean)
      : typeof data.tags === "string"
        ? data.tags.split(",").map((t) => t.trim()).filter(Boolean)
        : [];

    const payload = {
      slug: finalSlug,
      title: data.title.trim(),
      subtitle: normalizeNullableString(data.subtitle),
      placement: data.placement || "culture_gallery",
      category: data.category || "kalan",
      badge: normalizeNullableString(data.badge),
      badge_class: normalizeNullableString(data.badgeClass || data.badge_class),
      image_url: normalizeNullableString(data.imageUrl ?? data.image_url),
      author: normalizeNullableString(data.author),
      location: normalizeNullableString(data.location),
      year: normalizeNullableString(data.year),
      description: normalizeNullableString(data.description),
      curator_note: normalizeNullableString(data.curatorNote ?? data.curator_note),
      tags,
      row_group: Number(data.rowGroup ?? data.row_group ?? 1) || 1,
      display_order: Number(data.displayOrder ?? data.display_order ?? 0) || 0,
      is_active: data.isActive !== undefined ? Boolean(data.isActive) : true,
      created_at: new Date(),
      updated_at: new Date(),
    };

    const [created] = await knex("gallery_photos").insert(payload).returning("*");
    cache.invalidateTag("gallery");

    await activityLogService.logActivity({
      actor,
      action: "GALLERY_CREATE",
      targetType: "gallery_photo",
      targetId: String(created.id),
      targetTitle: created.title,
      details: { placement: created.placement, category: created.category },
    });

    return this._mapGalleryRow(created);
  }

  async updateGalleryPhoto(id, data, actor) {
    const knex = requireDb();
    const existing = await knex("gallery_photos").where("id", id).first();
    if (!existing) {
      const err = new Error("Không tìm thấy mục hình ảnh cần cập nhật.");
      err.status = 404;
      throw err;
    }

    const updates = { updated_at: new Date() };
    if (data.title !== undefined) updates.title = String(data.title).trim();
    if (data.subtitle !== undefined) updates.subtitle = normalizeNullableString(data.subtitle);
    if (data.placement !== undefined) updates.placement = data.placement;
    if (data.category !== undefined) updates.category = data.category;
    if (data.badge !== undefined) updates.badge = normalizeNullableString(data.badge);
    if (data.badgeClass !== undefined || data.badge_class !== undefined) {
      updates.badge_class = normalizeNullableString(data.badgeClass ?? data.badge_class);
    }
    if (data.imageUrl !== undefined || data.image_url !== undefined) {
      updates.image_url = normalizeNullableString(data.imageUrl ?? data.image_url);
    }
    if (data.author !== undefined) updates.author = normalizeNullableString(data.author);
    if (data.location !== undefined) updates.location = normalizeNullableString(data.location);
    if (data.year !== undefined) updates.year = normalizeNullableString(data.year);
    if (data.description !== undefined) updates.description = normalizeNullableString(data.description);
    if (data.curatorNote !== undefined || data.curator_note !== undefined) {
      updates.curator_note = normalizeNullableString(data.curatorNote ?? data.curator_note);
    }
    if (data.tags !== undefined) {
      updates.tags = Array.isArray(data.tags)
        ? data.tags.map((t) => String(t).trim()).filter(Boolean)
        : typeof data.tags === "string"
          ? data.tags.split(",").map((t) => t.trim()).filter(Boolean)
          : [];
    }
    if (data.rowGroup !== undefined || data.row_group !== undefined) {
      updates.row_group = Number(data.rowGroup ?? data.row_group) || 1;
    }
    if (data.displayOrder !== undefined || data.display_order !== undefined) {
      updates.display_order = Number(data.displayOrder ?? data.display_order) || 0;
    }
    if (data.isActive !== undefined || data.is_active !== undefined) {
      updates.is_active = Boolean(data.isActive ?? data.is_active);
    }

    const [updated] = await knex("gallery_photos").where("id", id).update(updates).returning("*");
    cache.invalidateTag("gallery");

    await activityLogService.logActivity({
      actor,
      action: "GALLERY_UPDATE",
      targetType: "gallery_photo",
      targetId: String(id),
      targetTitle: updated.title,
      details: { placement: updated.placement },
    });

    return this._mapGalleryRow(updated);
  }

  async deleteGalleryPhoto(id, actor) {
    const knex = requireDb();
    const existing = await knex("gallery_photos").where("id", id).first();
    if (!existing) {
      const err = new Error("Không tìm thấy mục hình ảnh cần xóa.");
      err.status = 404;
      throw err;
    }

    await knex("gallery_photos").where("id", id).del();
    cache.invalidateTag("gallery");

    await activityLogService.logActivity({
      actor,
      action: "GALLERY_DELETE",
      targetType: "gallery_photo",
      targetId: String(id),
      targetTitle: existing.title,
      details: { placement: existing.placement },
    });

    return { deleted: true, id };
  }

  // =========================================================================
  // 2. DIGITAL HERITAGE SITES (digital_heritage_sites)
  // =========================================================================
  _mapSiteRow(r) {
    return {
      id: r.id,
      slug: r.slug,
      name: r.name,
      ancientName: r.ancient_name || "",
      century: r.century || "",
      district: r.district || "",
      coords: parseJsonField(r.coords, [11.6033, 108.9482]),
      preservationStatus: r.preservation_status || "Đang bảo tồn tốt",
      scanResolution: r.scan_resolution || "",
      model3DUrl: r.model_3d_url || undefined,
      image: r.image_url || null,
      description: r.description || "",
      artifactsCount: Number(r.artifacts_count || 0),
      displayOrder: Number(r.display_order || 0),
      isActive: Boolean(r.is_active),
    };
  }

  async getDigitalSites({ search = "", activeOnly = true } = {}) {
    const cacheKey = `digital:sites:${search}:${activeOnly}`;
    if (activeOnly && !search) {
      const cached = cache.get(cacheKey);
      if (cached) return cached;
    }
    const knex = requireDb();
    let query = knex("digital_heritage_sites");
    if (activeOnly) query = query.where("is_active", true);
    if (search && search.trim()) {
      const q = `%${search.trim()}%`;
      query = query.where(function () {
        this.where("name", "ilike", q)
          .orWhere("ancient_name", "ilike", q)
          .orWhere("district", "ilike", q);
      });
    }
    const rows = await query.orderBy("display_order", "asc").orderBy("created_at", "desc");
    const items = rows.map((r) => this._mapSiteRow(r));
    if (activeOnly && !search) {
      cache.set(cacheKey, items, { ttlMs: 3 * 60 * 1000, tags: ["digital_heritage"] });
    }
    return items;
  }

  async createDigitalSite(data, actor) {
    const knex = requireDb();
    if (!data.name || !data.name.trim()) {
      const err = new Error("Tên điểm di sản không được để trống.");
      err.status = 400;
      throw err;
    }
    const baseSlug = data.slug?.trim() ? slugify(data.slug) : slugify(data.name);
    const existing = await knex("digital_heritage_sites").where("slug", baseSlug).first();
    const finalSlug = existing ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

    const coords = Array.isArray(data.coords)
      ? data.coords.map(Number)
      : [Number(data.lat || 11.6033), Number(data.lng || 108.9482)];

    const [created] = await knex("digital_heritage_sites")
      .insert({
        slug: finalSlug,
        name: data.name.trim(),
        ancient_name: normalizeNullableString(data.ancientName ?? data.ancient_name),
        century: normalizeNullableString(data.century),
        district: normalizeNullableString(data.district),
        coords: JSON.stringify(coords),
        preservation_status: data.preservationStatus || data.preservation_status || "Đang bảo tồn tốt",
        scan_resolution: normalizeNullableString(data.scanResolution ?? data.scan_resolution),
        model_3d_url: normalizeNullableString(data.model3DUrl ?? data.model_3d_url),
        image_url: normalizeNullableString(data.image ?? data.image_url),
        description: normalizeNullableString(data.description),
        artifacts_count: Number(data.artifactsCount ?? data.artifacts_count ?? 0) || 0,
        display_order: Number(data.displayOrder ?? data.display_order ?? 0) || 0,
        is_active: data.isActive !== undefined ? Boolean(data.isActive) : true,
        created_at: new Date(),
        updated_at: new Date(),
      })
      .returning("*");

    cache.invalidateTag("digital_heritage");
    await activityLogService.logActivity({
      actor,
      action: "DIGITAL_SITE_CREATE",
      targetType: "digital_heritage_site",
      targetId: String(created.id),
      targetTitle: created.name,
    });
    return this._mapSiteRow(created);
  }

  async updateDigitalSite(id, data, actor) {
    const knex = requireDb();
    const existing = await knex("digital_heritage_sites").where("id", id).first();
    if (!existing) {
      const err = new Error("Không tìm thấy điểm di sản số hóa.");
      err.status = 404;
      throw err;
    }

    const updates = { updated_at: new Date() };
    if (data.name !== undefined) updates.name = String(data.name).trim();
    if (data.ancientName !== undefined || data.ancient_name !== undefined) {
      updates.ancient_name = normalizeNullableString(data.ancientName ?? data.ancient_name);
    }
    if (data.century !== undefined) updates.century = normalizeNullableString(data.century);
    if (data.district !== undefined) updates.district = normalizeNullableString(data.district);
    if (data.coords !== undefined) updates.coords = JSON.stringify(data.coords);
    if (data.preservationStatus !== undefined || data.preservation_status !== undefined) {
      updates.preservation_status = data.preservationStatus ?? data.preservation_status;
    }
    if (data.scanResolution !== undefined || data.scan_resolution !== undefined) {
      updates.scan_resolution = normalizeNullableString(data.scanResolution ?? data.scan_resolution);
    }
    if (data.model3DUrl !== undefined || data.model_3d_url !== undefined) {
      updates.model_3d_url = normalizeNullableString(data.model3DUrl ?? data.model_3d_url);
    }
    if (data.image !== undefined || data.image_url !== undefined) {
      updates.image_url = normalizeNullableString(data.image ?? data.image_url);
    }
    if (data.description !== undefined) updates.description = normalizeNullableString(data.description);
    if (data.artifactsCount !== undefined || data.artifacts_count !== undefined) {
      updates.artifacts_count = Number(data.artifactsCount ?? data.artifacts_count) || 0;
    }
    if (data.displayOrder !== undefined || data.display_order !== undefined) {
      updates.display_order = Number(data.displayOrder ?? data.display_order) || 0;
    }
    if (data.isActive !== undefined || data.is_active !== undefined) {
      updates.is_active = Boolean(data.isActive ?? data.is_active);
    }

    const [updated] = await knex("digital_heritage_sites").where("id", id).update(updates).returning("*");
    cache.invalidateTag("digital_heritage");
    await activityLogService.logActivity({
      actor,
      action: "DIGITAL_SITE_UPDATE",
      targetType: "digital_heritage_site",
      targetId: String(id),
      targetTitle: updated.name,
    });
    return this._mapSiteRow(updated);
  }

  async deleteDigitalSite(id, actor) {
    const knex = requireDb();
    const existing = await knex("digital_heritage_sites").where("id", id).first();
    if (!existing) {
      const err = new Error("Không tìm thấy điểm di sản cần xóa.");
      err.status = 404;
      throw err;
    }
    await knex("digital_heritage_sites").where("id", id).del();
    cache.invalidateTag("digital_heritage");
    await activityLogService.logActivity({
      actor,
      action: "DIGITAL_SITE_DELETE",
      targetType: "digital_heritage_site",
      targetId: String(id),
      targetTitle: existing.name,
    });
    return { deleted: true, id };
  }

  // =========================================================================
  // 3. DIGITAL 3D MODELS (digital_models_3d)
  // =========================================================================
  _mapModelRow(r) {
    return {
      id: r.id,
      slug: r.slug,
      title: r.title,
      category: r.category || "monument",
      material: r.material || "",
      period: r.period || "",
      origin: r.origin || "",
      polygonCount: r.polygon_count || "",
      previewImage: r.preview_image || null,
      modelUrl: r.model_url || null,
      description: r.description || "",
      highlights: parseJsonField(r.highlights, []),
      displayOrder: Number(r.display_order || 0),
      isActive: Boolean(r.is_active),
    };
  }

  async getDigitalModels({ category = "all", activeOnly = true } = {}) {
    const cacheKey = `digital:models:${category}:${activeOnly}`;
    if (activeOnly) {
      const cached = cache.get(cacheKey);
      if (cached) return cached;
    }
    const knex = requireDb();
    let query = knex("digital_models_3d");
    if (activeOnly) query = query.where("is_active", true);
    if (category && category !== "all") query = query.where("category", category);
    const rows = await query.orderBy("display_order", "asc").orderBy("created_at", "desc");
    const items = rows.map((r) => this._mapModelRow(r));
    if (activeOnly) {
      cache.set(cacheKey, items, { ttlMs: 3 * 60 * 1000, tags: ["digital_heritage"] });
    }
    return items;
  }

  async createDigitalModel(data, actor) {
    const knex = requireDb();
    if (!data.title || !data.title.trim()) {
      const err = new Error("Tên mô hình 3D không được để trống.");
      err.status = 400;
      throw err;
    }
    const baseSlug = data.slug?.trim() ? slugify(data.slug) : slugify(data.title);
    const existing = await knex("digital_models_3d").where("slug", baseSlug).first();
    const finalSlug = existing ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

    const highlights = Array.isArray(data.highlights)
      ? data.highlights.filter(Boolean)
      : typeof data.highlights === "string"
        ? data.highlights.split("\n").map((s) => s.trim()).filter(Boolean)
        : [];

    const [created] = await knex("digital_models_3d")
      .insert({
        slug: finalSlug,
        title: data.title.trim(),
        category: data.category || "monument",
        material: normalizeNullableString(data.material),
        period: normalizeNullableString(data.period),
        origin: normalizeNullableString(data.origin),
        polygon_count: normalizeNullableString(data.polygonCount ?? data.polygon_count),
        preview_image: normalizeNullableString(data.previewImage ?? data.preview_image),
        model_url: normalizeNullableString(data.modelUrl ?? data.model_url),
        description: normalizeNullableString(data.description),
        highlights: JSON.stringify(highlights),
        display_order: Number(data.displayOrder ?? data.display_order ?? 0) || 0,
        is_active: data.isActive !== undefined ? Boolean(data.isActive) : true,
        created_at: new Date(),
        updated_at: new Date(),
      })
      .returning("*");

    cache.invalidateTag("digital_heritage");
    await activityLogService.logActivity({
      actor,
      action: "DIGITAL_MODEL_CREATE",
      targetType: "digital_model_3d",
      targetId: String(created.id),
      targetTitle: created.title,
    });
    return this._mapModelRow(created);
  }

  async updateDigitalModel(id, data, actor) {
    const knex = requireDb();
    const existing = await knex("digital_models_3d").where("id", id).first();
    if (!existing) {
      const err = new Error("Không tìm thấy mô hình 3D cần cập nhật.");
      err.status = 404;
      throw err;
    }
    const updates = { updated_at: new Date() };
    if (data.title !== undefined) updates.title = String(data.title).trim();
    if (data.category !== undefined) updates.category = data.category;
    if (data.material !== undefined) updates.material = normalizeNullableString(data.material);
    if (data.period !== undefined) updates.period = normalizeNullableString(data.period);
    if (data.origin !== undefined) updates.origin = normalizeNullableString(data.origin);
    if (data.polygonCount !== undefined || data.polygon_count !== undefined) {
      updates.polygon_count = normalizeNullableString(data.polygonCount ?? data.polygon_count);
    }
    if (data.previewImage !== undefined || data.preview_image !== undefined) {
      updates.preview_image = normalizeNullableString(data.previewImage ?? data.preview_image);
    }
    if (data.modelUrl !== undefined || data.model_url !== undefined) {
      updates.model_url = normalizeNullableString(data.modelUrl ?? data.model_url);
    }
    if (data.description !== undefined) updates.description = normalizeNullableString(data.description);
    if (data.highlights !== undefined) {
      const highlights = Array.isArray(data.highlights)
        ? data.highlights.filter(Boolean)
        : typeof data.highlights === "string"
          ? data.highlights.split("\n").map((s) => s.trim()).filter(Boolean)
          : [];
      updates.highlights = JSON.stringify(highlights);
    }
    if (data.displayOrder !== undefined || data.display_order !== undefined) {
      updates.display_order = Number(data.displayOrder ?? data.display_order) || 0;
    }
    if (data.isActive !== undefined || data.is_active !== undefined) {
      updates.is_active = Boolean(data.isActive ?? data.is_active);
    }

    const [updated] = await knex("digital_models_3d").where("id", id).update(updates).returning("*");
    cache.invalidateTag("digital_heritage");
    await activityLogService.logActivity({
      actor,
      action: "DIGITAL_MODEL_UPDATE",
      targetType: "digital_model_3d",
      targetId: String(id),
      targetTitle: updated.title,
    });
    return this._mapModelRow(updated);
  }

  async deleteDigitalModel(id, actor) {
    const knex = requireDb();
    const existing = await knex("digital_models_3d").where("id", id).first();
    if (!existing) {
      const err = new Error("Không tìm thấy mô hình 3D cần xóa.");
      err.status = 404;
      throw err;
    }
    await knex("digital_models_3d").where("id", id).del();
    cache.invalidateTag("digital_heritage");
    await activityLogService.logActivity({
      actor,
      action: "DIGITAL_MODEL_DELETE",
      targetType: "digital_model_3d",
      targetId: String(id),
      targetTitle: existing.title,
    });
    return { deleted: true, id };
  }

  // =========================================================================
  // 4. DIGITAL INSCRIPTIONS (digital_inscriptions)
  // =========================================================================
  _mapInscriptionRow(r) {
    return {
      id: r.id,
      code: r.code,
      title: r.title,
      language: r.language || "Chăm Cổ",
      material: r.material || "",
      foundLocation: r.found_location || "",
      preservationPlace: r.preservation_place || "",
      transliterationSnippet: r.transliteration_snippet || "",
      vietnameseMeaning: r.vietnamese_meaning || "",
      image: r.image_url || null,
      displayOrder: Number(r.display_order || 0),
      isActive: Boolean(r.is_active),
    };
  }

  async getDigitalInscriptions({ search = "", activeOnly = true } = {}) {
    const cacheKey = `digital:inscriptions:${search}:${activeOnly}`;
    if (activeOnly && !search) {
      const cached = cache.get(cacheKey);
      if (cached) return cached;
    }
    const knex = requireDb();
    let query = knex("digital_inscriptions");
    if (activeOnly) query = query.where("is_active", true);
    if (search && search.trim()) {
      const q = `%${search.trim()}%`;
      query = query.where(function () {
        this.where("code", "ilike", q)
          .orWhere("title", "ilike", q)
          .orWhere("vietnamese_meaning", "ilike", q);
      });
    }
    const rows = await query.orderBy("display_order", "asc").orderBy("created_at", "desc");
    const items = rows.map((r) => this._mapInscriptionRow(r));
    if (activeOnly && !search) {
      cache.set(cacheKey, items, { ttlMs: 3 * 60 * 1000, tags: ["digital_heritage"] });
    }
    return items;
  }

  async createDigitalInscription(data, actor) {
    const knex = requireDb();
    if (!data.code || !data.code.trim() || !data.title || !data.title.trim()) {
      const err = new Error("Mã bia ký và tiêu đề không được để trống.");
      err.status = 400;
      throw err;
    }
    const [created] = await knex("digital_inscriptions")
      .insert({
        code: data.code.trim(),
        title: data.title.trim(),
        language: data.language || "Chăm Cổ",
        material: normalizeNullableString(data.material),
        found_location: normalizeNullableString(data.foundLocation ?? data.found_location),
        preservation_place: normalizeNullableString(data.preservationPlace ?? data.preservation_place),
        transliteration_snippet: normalizeNullableString(
          data.transliterationSnippet ?? data.transliteration_snippet
        ),
        vietnamese_meaning: normalizeNullableString(data.vietnameseMeaning ?? data.vietnamese_meaning),
        image_url: normalizeNullableString(data.image ?? data.image_url),
        display_order: Number(data.displayOrder ?? data.display_order ?? 0) || 0,
        is_active: data.isActive !== undefined ? Boolean(data.isActive) : true,
        created_at: new Date(),
        updated_at: new Date(),
      })
      .returning("*");

    cache.invalidateTag("digital_heritage");
    await activityLogService.logActivity({
      actor,
      action: "DIGITAL_INSCRIPTION_CREATE",
      targetType: "digital_inscription",
      targetId: String(created.id),
      targetTitle: `${created.code} - ${created.title}`,
    });
    return this._mapInscriptionRow(created);
  }

  async updateDigitalInscription(id, data, actor) {
    const knex = requireDb();
    const existing = await knex("digital_inscriptions").where("id", id).first();
    if (!existing) {
      const err = new Error("Không tìm thấy văn bia cần cập nhật.");
      err.status = 404;
      throw err;
    }
    const updates = { updated_at: new Date() };
    if (data.code !== undefined) updates.code = String(data.code).trim();
    if (data.title !== undefined) updates.title = String(data.title).trim();
    if (data.language !== undefined) updates.language = data.language;
    if (data.material !== undefined) updates.material = normalizeNullableString(data.material);
    if (data.foundLocation !== undefined || data.found_location !== undefined) {
      updates.found_location = normalizeNullableString(data.foundLocation ?? data.found_location);
    }
    if (data.preservationPlace !== undefined || data.preservation_place !== undefined) {
      updates.preservation_place = normalizeNullableString(
        data.preservationPlace ?? data.preservation_place
      );
    }
    if (data.transliterationSnippet !== undefined || data.transliteration_snippet !== undefined) {
      updates.transliteration_snippet = normalizeNullableString(
        data.transliterationSnippet ?? data.transliteration_snippet
      );
    }
    if (data.vietnameseMeaning !== undefined || data.vietnamese_meaning !== undefined) {
      updates.vietnamese_meaning = normalizeNullableString(
        data.vietnameseMeaning ?? data.vietnamese_meaning
      );
    }
    if (data.image !== undefined || data.image_url !== undefined) {
      updates.image_url = normalizeNullableString(data.image ?? data.image_url);
    }
    if (data.displayOrder !== undefined || data.display_order !== undefined) {
      updates.display_order = Number(data.displayOrder ?? data.display_order) || 0;
    }
    if (data.isActive !== undefined || data.is_active !== undefined) {
      updates.is_active = Boolean(data.isActive ?? data.is_active);
    }

    const [updated] = await knex("digital_inscriptions").where("id", id).update(updates).returning("*");
    cache.invalidateTag("digital_heritage");
    await activityLogService.logActivity({
      actor,
      action: "DIGITAL_INSCRIPTION_UPDATE",
      targetType: "digital_inscription",
      targetId: String(id),
      targetTitle: `${updated.code} - ${updated.title}`,
    });
    return this._mapInscriptionRow(updated);
  }

  async deleteDigitalInscription(id, actor) {
    const knex = requireDb();
    const existing = await knex("digital_inscriptions").where("id", id).first();
    if (!existing) {
      const err = new Error("Không tìm thấy văn bia cần xóa.");
      err.status = 404;
      throw err;
    }
    await knex("digital_inscriptions").where("id", id).del();
    cache.invalidateTag("digital_heritage");
    await activityLogService.logActivity({
      actor,
      action: "DIGITAL_INSCRIPTION_DELETE",
      targetType: "digital_inscription",
      targetId: String(id),
      targetTitle: `${existing.code} - ${existing.title}`,
    });
    return { deleted: true, id };
  }
}

module.exports = new ContentService();
