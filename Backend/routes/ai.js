const express = require('express');
const router = express.Router();
const isAuth = require('../middleware/auth');
const { getAIRecommendations } = require('../controllers/aiController');

router.post('/recommendations', isAuth, getAIRecommendations);

module.exports = router;