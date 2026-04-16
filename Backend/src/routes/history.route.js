// src/routes/history.route.js
const express = require('express');
const router = express.Router();
const historyController = require('../controllers/readingHistory.controller');

// record event
router.post('/', historyController.addHistory);

// detailed list (for profile / analytics)
router.get('/my', historyController.getUserHistory);

// sirf bookIds for recommendations
router.get('/book-ids', historyController.getUserHistoryBookIds);

module.exports = router;
