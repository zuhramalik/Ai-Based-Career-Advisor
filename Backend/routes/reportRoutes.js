// backend/routes/reportRoutes.js

const express = require('express');
const router = express.Router();
const isAuth = require('../middleware/auth');
const { generatePDFReport, getReportPreview } = require('../controllers/reportController');

// Generate and download PDF report
router.get('/generate-pdf', isAuth, generatePDFReport);

// Get report preview data
router.get('/preview', isAuth, getReportPreview);

module.exports = router;
