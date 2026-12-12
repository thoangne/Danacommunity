const express = require("express");
const contentController = require("../controllers/contentController");

const router = express.Router();

// Gallery Photos công khai (lọc theo placement / category / search)
router.get("/gallery", contentController.getPublicGallery);

// Số hóa Di sản công khai
router.get("/digital-heritage/sites", contentController.getPublicDigitalSites);
router.get("/digital-heritage/models", contentController.getPublicDigitalModels);
router.get("/digital-heritage/inscriptions", contentController.getPublicDigitalInscriptions);

module.exports = router;
