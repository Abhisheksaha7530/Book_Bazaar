// models/Cart.js
const mongoose = require("mongoose");

const cartSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    items: [
      {
        book: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Book',
          required: true,
        },
        addedAt: {
          type: Date,
          default: Date.now,
        },
      }
    ],
    totalItems: {
      type: Number,
      default: 0,
    },
  },
  { 
    timestamps: true 
  }
);

// Update total items count
cartSchema.pre('save', function(next) {
  this.totalItems = this.items.length;
  next();
});

module.exports = mongoose.model("Cart", cartSchema);