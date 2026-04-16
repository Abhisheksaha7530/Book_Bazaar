const express = require('express');
const router = express.Router();
const rentalController = require('../controllers/rental.controller');

// Create rental
router.post('/', rentalController.createRental);

// Get all rentals (admin/debug)
router.get('/', rentalController.getAllRentals);

// Get rentals for specific user  →  /api/v1/rentals/my?userId=...
router.get('/my', rentalController.getUserRentals);

// 🔹 NEW: Return rental
// PATCH /api/v1/rentals/:id/return
router.patch('/:id/return', rentalController.returnRental);

module.exports = router;
