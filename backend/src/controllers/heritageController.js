const heritageService = require("../services/heritageService");

class HeritageController {
  async getWaypoints(req, res, next) {
    try {
      const data = await heritageService.getWaypoints();
      res.status(200).json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }

  async getWaypointBySlug(req, res, next) {
    try {
      const data = await heritageService.getWaypointBySlug(req.params.slug);
      if (!data) {
        return res.status(404).json({ success: false, message: "Không tìm thấy điểm di sản." });
      }
      res.status(200).json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }

  async getTestimonials(req, res, next) {
    try {
      const data = await heritageService.getTestimonials();
      res.status(200).json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }

  async getTours(req, res, next) {
    try {
      const data = await heritageService.getTours();
      res.status(200).json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }

  async getTourBySlug(req, res, next) {
    try {
      const data = await heritageService.getTourBySlug(req.params.slug);
      if (!data) {
        return res.status(404).json({ success: false, message: "Không tìm thấy hành trình tour." });
      }
      res.status(200).json({ success: true, data });
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new HeritageController();
