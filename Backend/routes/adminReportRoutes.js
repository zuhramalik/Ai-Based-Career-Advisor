const express = require("express");
const router = express.Router();
const isAdmin = require("../middleware/isAdmin");
const { 
  getAnalytics, 
  exportReportPDF, 
  exportReportJSON 
} = require("../controllers/adminReportController");

// Get analytics data
router.get("/analytics", isAdmin, getAnalytics);

// Export as PDF
router.get("/export-pdf", isAdmin, exportReportPDF);

// Export as JSON
router.get("/export-json", isAdmin, exportReportJSON);

module.exports = router;