const express = require("express");
const heritageController = require("../controllers/heritageController");

const router = express.Router();

// 1. Điểm di sản & trạm dẫn giải (Waypoints & Stations)
router.get("/waypoints", heritageController.getWaypoints);
router.get("/waypoints/:slug", heritageController.getWaypointBySlug);

// 2. Đánh giá khách hàng & học giả (Testimonials)
router.get("/testimonials", heritageController.getTestimonials);

// 3. Tour du lịch di sản (Tours)
router.get("/tours", heritageController.getTours);
router.get("/tours/:slug", heritageController.getTourBySlug);

module.exports = router;
