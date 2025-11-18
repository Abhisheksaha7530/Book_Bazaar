// models/Shipping.js
const mongoose = require("mongoose");

const shippingSchema = new mongoose.Schema(
  {
    book: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Book',
      required: true,
      unique: true,
    },
    methods: [{
      name: {
        type: String,
        enum: ['Standard Delivery', 'Express Delivery', 'Local Pickup'],
        required: true,
      },
      charge: {
        type: Number,
        required: true,
        min: 0,
      },
      estimatedDays: {
        type: String,
        required: true,
      },
      available: {
        type: Boolean,
        default: true,
      },
    }],
  },
  { 
    timestamps: true 
  }
);

module.exports = mongoose.model("Shipping", shippingSchema);