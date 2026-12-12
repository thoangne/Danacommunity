const contentService = require("../services/contentService");

function handleError(res, err) {
  const status = err.status || (err.code === "23505" ? 409 : 500);
  const message =
    err.code === "23505"
      ? "Mã định danh / slug đã tồn tại trong cơ sở dữ liệu."
      : err.message || "Lỗi xử lý dữ liệu từ cơ sở dữ liệu.";
  return res.status(status).json({ success: false, message });
}

class ContentController {
  // --- PUBLIC ---
  async getPublicGallery(req, res) {
    try {
      const { placement = "all", category = "all", search = "" } = req.query;
      const data = await contentService.getGalleryPhotos({
        placement,
        category,
        search,
        activeOnly: true,
      });
      res.status(200).json({ success: true, data });
    } catch (err) {
      handleError(res, err);
    }
  }

  async getPublicDigitalSites(req, res) {
    try {
      const { search = "" } = req.query;
      const data = await contentService.getDigitalSites({ search, activeOnly: true });
      res.status(200).json({ success: true, data });
    } catch (err) {
      handleError(res, err);
    }
  }

  async getPublicDigitalModels(req, res) {
    try {
      const { category = "all" } = req.query;
      const data = await contentService.getDigitalModels({ category, activeOnly: true });
      res.status(200).json({ success: true, data });
    } catch (err) {
      handleError(res, err);
    }
  }

  async getPublicDigitalInscriptions(req, res) {
    try {
      const { search = "" } = req.query;
      const data = await contentService.getDigitalInscriptions({ search, activeOnly: true });
      res.status(200).json({ success: true, data });
    } catch (err) {
      handleError(res, err);
    }
  }

  // --- ADMIN GALLERY CRUD ---
  async getAdminGallery(req, res) {
    try {
      const { placement = "all", category = "all", search = "" } = req.query;
      const data = await contentService.getGalleryPhotos({
        placement,
        category,
        search,
        activeOnly: false,
      });
      res.status(200).json({ success: true, data });
    } catch (err) {
      handleError(res, err);
    }
  }

  async createGalleryPhoto(req, res) {
    try {
      const created = await contentService.createGalleryPhoto(req.body, req.user);
      res.status(201).json({ success: true, data: created });
    } catch (err) {
      handleError(res, err);
    }
  }

  async updateGalleryPhoto(req, res) {
    try {
      const updated = await contentService.updateGalleryPhoto(req.params.id, req.body, req.user);
      res.status(200).json({ success: true, data: updated });
    } catch (err) {
      handleError(res, err);
    }
  }

  async deleteGalleryPhoto(req, res) {
    try {
      const result = await contentService.deleteGalleryPhoto(req.params.id, req.user);
      res.status(200).json({ success: true, data: result });
    } catch (err) {
      handleError(res, err);
    }
  }

  // --- ADMIN DIGITAL SITES CRUD ---
  async getAdminDigitalSites(req, res) {
    try {
      const { search = "" } = req.query;
      const data = await contentService.getDigitalSites({ search, activeOnly: false });
      res.status(200).json({ success: true, data });
    } catch (err) {
      handleError(res, err);
    }
  }

  async createDigitalSite(req, res) {
    try {
      const created = await contentService.createDigitalSite(req.body, req.user);
      res.status(201).json({ success: true, data: created });
    } catch (err) {
      handleError(res, err);
    }
  }

  async updateDigitalSite(req, res) {
    try {
      const updated = await contentService.updateDigitalSite(req.params.id, req.body, req.user);
      res.status(200).json({ success: true, data: updated });
    } catch (err) {
      handleError(res, err);
    }
  }

  async deleteDigitalSite(req, res) {
    try {
      const result = await contentService.deleteDigitalSite(req.params.id, req.user);
      res.status(200).json({ success: true, data: result });
    } catch (err) {
      handleError(res, err);
    }
  }

  // --- ADMIN DIGITAL 3D MODELS CRUD ---
  async getAdminDigitalModels(req, res) {
    try {
      const { category = "all" } = req.query;
      const data = await contentService.getDigitalModels({ category, activeOnly: false });
      res.status(200).json({ success: true, data });
    } catch (err) {
      handleError(res, err);
    }
  }

  async createDigitalModel(req, res) {
    try {
      const created = await contentService.createDigitalModel(req.body, req.user);
      res.status(201).json({ success: true, data: created });
    } catch (err) {
      handleError(res, err);
    }
  }

  async updateDigitalModel(req, res) {
    try {
      const updated = await contentService.updateDigitalModel(req.params.id, req.body, req.user);
      res.status(200).json({ success: true, data: updated });
    } catch (err) {
      handleError(res, err);
    }
  }

  async deleteDigitalModel(req, res) {
    try {
      const result = await contentService.deleteDigitalModel(req.params.id, req.user);
      res.status(200).json({ success: true, data: result });
    } catch (err) {
      handleError(res, err);
    }
  }

  // --- ADMIN DIGITAL INSCRIPTIONS CRUD ---
  async getAdminDigitalInscriptions(req, res) {
    try {
      const { search = "" } = req.query;
      const data = await contentService.getDigitalInscriptions({ search, activeOnly: false });
      res.status(200).json({ success: true, data });
    } catch (err) {
      handleError(res, err);
    }
  }

  async createDigitalInscription(req, res) {
    try {
      const created = await contentService.createDigitalInscription(req.body, req.user);
      res.status(201).json({ success: true, data: created });
    } catch (err) {
      handleError(res, err);
    }
  }

  async updateDigitalInscription(req, res) {
    try {
      const updated = await contentService.updateDigitalInscription(req.params.id, req.body, req.user);
      res.status(200).json({ success: true, data: updated });
    } catch (err) {
      handleError(res, err);
    }
  }

  async deleteDigitalInscription(req, res) {
    try {
      const result = await contentService.deleteDigitalInscription(req.params.id, req.user);
      res.status(200).json({ success: true, data: result });
    } catch (err) {
      handleError(res, err);
    }
  }
}

module.exports = new ContentController();
