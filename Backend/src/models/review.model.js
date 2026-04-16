// src/models/review.model.js
const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    // "book" ya "seller"
    type: {
      type: String,
      enum: ['book', 'seller'],
      required: true,
    },

    rating: {
      type: Number,
      min: 1,
      max: 5,
      required: true,
    },

    title: {
      type: String,
      trim: true,
    },

    comment: {
      type: String,
      trim: true,
      maxlength: 1000,
    },

    // jisne review diya
    reviewer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    reviewerName: {
      type: String,
      trim: true,
    },

    // ---------- BOOK review fields ----------
    book: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Book',
    },
    bookTitle: String,
    bookAuthor: String,

    // ---------- SELLER review fields ----------
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    sellerName: String,

    verified: {
      type: Boolean,
      default: false,
    },

    helpfulCount: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

reviewSchema.index({ type: 1, book: 1, seller: 1 });
reviewSchema.index({ rating: -1, createdAt: -1 });

module.exports = mongoose.model('Review', reviewSchema);
