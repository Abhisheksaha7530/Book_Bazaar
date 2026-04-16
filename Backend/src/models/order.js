// src/models/order.js
const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  bookId: { type: mongoose.Schema.Types.ObjectId, ref: 'Book', required: true },
  title: String,
  price: { type: Number, required: true },
  quantity: { type: Number, default: 1 },
  seller: { type: String }, // sellerId string
});

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [orderItemSchema],

  address: {
    name: String,
    phone: String,
    line1: String,
    city: String,
    state: String,
    pincode: String,
  },

  amount: { type: Number, required: true },
  shippingCharges: { type: Number, default: 0 },

  payment: {
    method: String,
    transactionId: String,
    status: {
      type: String,
      enum: ['pending', 'paid', 'failed'],
      default: 'pending'
    },
  },

  status: {
    type: String,
    enum: ['created', 'processing', 'shipped', 'delivered', 'cancelled'],
    default: 'created',
  },

}, { timestamps: true });

/**
 * 🔥 THIS LINE FIXES OverwriteModelError
 */
module.exports =
  mongoose.models.Order || mongoose.model('Order', orderSchema);
