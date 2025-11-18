// models/Review.js
const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
    book: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Book',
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
    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Order',
      required: true,
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    comment: {
      type: String,
      required: true,
      maxlength: 1000,
    },
    verified: {
      type: Boolean,
      default: true, // True if from actual purchase
    },
    helpful: {
      type: Number,
      default: 0,
    },
  },
  { 
    timestamps: true 
  }
);

// Prevent duplicate reviews - one review per user per book
reviewSchema.index({ book: 1, buyer: 1 }, { unique: true });

// Update book average rating after review
reviewSchema.post('save', async function() {
  const Book = mongoose.model('Book');
  const reviews = await mongoose.model('Review').find({ book: this.book });
  
  const avgRating = reviews.reduce((sum, rev) => sum + rev.rating, 0) / reviews.length;
  
  await Book.findByIdAndUpdate(this.book, {
    averageRating: avgRating,
    totalReviews: reviews.length,
  });
});

module.exports = mongoose.model("Review", reviewSchema);