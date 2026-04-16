// src/routes/order.route.js
const express = require('express');
const router = express.Router();
const orderController = require('../controllers/order.controller');

// POST create order
router.post('/', orderController.createOrder);

// GET user orders
router.get('/my', orderController.getUserOrders);

// PATCH update order
router.patch('/:orderId', orderController.updateOrder);

module.exports = router;
