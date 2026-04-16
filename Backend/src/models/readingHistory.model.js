// src/models/readingHistory.model.js
const mongoose = require('mongoose');

const readingHistorySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    book: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Book',
      required: true,
      index: true,
    },
    // view / wishlist / rented / purchased / reviewed …
    eventType: {
      type: String,
      enum: ['view', 'wishlist', 'rented', 'purchased', 'reviewed'],
      default: 'view',
    },
    // future me “liked” / “disliked” bhi add kar sakte ho
    weight: {
      type: Number,
      default: 1,
    },
  },
  { timestamps: true }
);

// ek user-book pair multiple bar ho sakta hai, lekin index help karega
readingHistorySchema.index({ user: 1, book: 1, eventType: 1, createdAt: -1 });

module.exports = mongoose.model('ReadingHistory', readingHistorySchema);
