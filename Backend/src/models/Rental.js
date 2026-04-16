// src/models/Rental.js
const mongoose = require('mongoose');

const rentalSchema = new mongoose.Schema(
  {
    book: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Book',
      required: true,
    },
    renter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    // ✅ per-day rent (auto set by controller)
    rentPerDay: {
      type: Number,
      required: true,
      min: 0,
    },

    rentalDays: {
      type: Number,
      required: true,
      min: 1,
      max: 60, // jo bhi limit rakhni ho
    },

    totalRent: {
      type: Number,
      required: true,
      min: 0,
    },

    // status of rental
    status: {
      type: String,
      enum: ['active', 'returned', 'late'],
      default: 'active',
    },

    rentedAt: {
      type: Date,
      default: Date.now,
    },

    dueDate: {
      type: Date,
      required: true,
    },

    returnedAt: {
      type: Date,
    },
  },
  {
    timestamps: true,
  }
);

rentalSchema.index({ renter: 1, status: 1 });
rentalSchema.index({ book: 1, status: 1 });

module.exports = mongoose.model('Rental', rentalSchema);
