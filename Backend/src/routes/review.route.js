// src/routes/review.route.js
const express = require('express');
const router = express.Router();
const reviewController = require('../controllers/review.controller');

// public: koi bhi dekh sakta hai
router.get('/books', reviewController.getBookReviews);
router.get('/sellers', reviewController.getSellerReviews);

// new review – ideally login required, abhi ke liye body se userId aa raha hai
router.post('/', reviewController.createReview);

// helpful button
router.post('/:id/helpful', reviewController.markHelpful);

module.exports = router;
