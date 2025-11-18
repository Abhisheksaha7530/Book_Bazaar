// models/Order.js
const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    orderNumber: {
      type: String,
      unique: true,
      required: true,
    },
    buyer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    book: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Book',
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    shippingMethod: {
      type: String,
      enum: ['Standard Delivery', 'Express Delivery', 'Local Pickup'],
      required: true,
    },
    shippingCharge: {
      type: Number,
      required: true,
      default: 0,
    },
    totalAmount: {
      type: Number,
      required: true,
    },
    shippingAddress: {
      fullAddress: { type: String, required: true },
      city: { type: String, required: true },
      state: { type: String, required: true },
      pincode: { type: String, required: true },
      phone: { type: String, required: true },
    },
    paymentMethod: {
      type: String,
      enum: ['COD', 'Online', 'UPI'],
      required: true,
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'completed', 'failed', 'refunded'],
      default: 'pending',
    },
    orderStatus: {
      type: String,
      enum: ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'],
      default: 'pending',
    },
    trackingNumber: {
      type: String,
    },
    estimatedDelivery: {
      type: Date,
    },
    deliveredAt: {
      type: Date,
    },
    cancelledAt: {
      type: Date,
    },
    cancellationReason: {
      type: String,
    },
    notes: {
      type: String,
      maxlength: 500,
    },
  },
  { 
    timestamps: true 
  }
);

// Generate unique order number before saving
orderSchema.pre('save', async function(next) {
  if (!this.orderNumber) {
    const count = await mongoose.model('Order').countDocuments();
    this.orderNumber = `ORD${Date.now()}${count + 1}`;
  }
  next();
});

// Update book status when order is confirmed
orderSchema.post('save', async function() {
  if (this.orderStatus === 'confirmed') {
    const Book = mongoose.model('Book');
    await Book.findByIdAndUpdate(this.book, { status: 'sold' });
    
    // Update seller total sales
    const User = mongoose.model('User');
    await User.findByIdAndUpdate(this.seller, { $inc: { totalSales: 1 } });
    await User.findByIdAndUpdate(this.buyer, { $inc: { totalPurchases: 1 } });
  }
});

module.exports = mongoose.model("Order", orderSchema);