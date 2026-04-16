// src/controllers/order.controller.js
const Order = require('../models/Order');
const Book = require('../models/book.model');
const User = require('../models/user.model');

exports.createOrder = async (req, res) => {
  try {
    const { userId, items, address, amount, payment } = req.body;

    if (!userId || !items || !items.length || !address) {
      return res.status(400).json({ success: false, message: 'Invalid payload' });
    }

    // validate user exists
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });

    // validate items and compute amount server-side (optional)
    let computed = 0;
    for (const it of items) {
      computed += (Number(it.price) || 0) * (Number(it.quantity) || 1);
    }

    // optional: compare computed with provided amount
    // if (Math.abs(computed - amount) > 2) return res.status(400).json({ success: false, message: 'Amount mismatch' });

    const order = await Order.create({
      user: userId,
      items,
      address,
      amount: computed,
      shippingCharges: req.body.shippingCharges || 0,
      payment: payment || { method: 'cash', status: payment?.status || 'pending' },
      status: payment?.status === 'paid' ? 'processing' : 'created',
    });

    // Optionally - mark books as sold/reserved
    // for simple flow, mark each Book.status = 'sold'
    for (const it of items) {
      try {
        if (it.bookId) {
          const b = await Book.findById(it.bookId);
          if (b) {
            b.status = 'sold';
            await b.save();
          }
        }
      } catch (e) {
        console.warn('Failed to update book status', e);
      }
    }

    return res.status(201).json({ success: true, data: order });
  } catch (err) {
    console.error('createOrder error', err);
    return res.status(500).json({ success: false, message: 'Internal server error', error: err.message });
  }
};

// Get orders for a user
exports.getUserOrders = async (req, res) => {
  try {
    const { userId } = req.query;
    if (!userId) return res.status(400).json({ success: false, message: 'userId required' });

    const orders = await Order.find({ user: userId }).sort({ createdAt: -1 }).populate('items.bookId', 'title author price');
    return res.json({ success: true, data: orders });
  } catch (err) {
    console.error('getUserOrders error', err);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

// Optional: update order status (e.g., payment callback)
exports.updateOrder = async (req, res) => {
  try {
    const { orderId } = req.params;
    const updates = req.body;
    const order = await Order.findByIdAndUpdate(orderId, updates, { new: true });
    if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
    return res.json({ success: true, data: order });
  } catch (err) {
    console.error('updateOrder error', err);
    return res.status(500).json({ success: false, message: 'Internal server error' });
  }
};
