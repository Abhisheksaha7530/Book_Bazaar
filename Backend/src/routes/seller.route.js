const express = require('express');
const router = express.Router();
const { protect } = require('../middlewares/auth.middleware');
const { getSellerDashboard } = require('../controllers/seller.controller');

router.get('/dashboard', protect, getSellerDashboard);

module.exports = router;
