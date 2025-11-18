// models/Book.js
const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    author: {
      type: String,
      required: true,
      trim: true,
    },
    isbn: {
      type: String,
      trim: true,
    },
    edition: {
      type: String,
      trim: true,
    },
    publisher: {
      type: String,
      trim: true,
    },
    language: {
      type: String,
      default: 'English',
    },
    pages: {
      type: Number,
    },
    subject: {
      type: String,
      required: true,
    },
    course: {
      type: String,
      required: true,
    },
    semester: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    originalPrice: {
      type: Number,
      required: true,
      min: 0,
    },
    condition: {
      type: String,
      enum: ['Like New', 'Good', 'Fair', 'Poor'],
      required: true,
    },
    conditionDetails: {
      type: String,
      maxlength: 500,
    },
    description: {
      type: String,
      required: true,
      maxlength: 2000,
    },
    features: [{
      type: String,
    }],
    images: {
      type: [String],
      validator: function(v){
        return v.length <= 5;
      }
    },
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    status: {
      type: String,
      enum: ['available', 'sold', 'reserved', 'inactive'],
      default: 'available',
    },
    featured: {
      type: Boolean,
      default: false,
    },
    averageRating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },
    totalReviews: {
      type: Number,
      default: 0,
    },
  },
  { 
    timestamps: true 
  }
);

// Index for search optimization
bookSchema.index({ title: 'text', author: 'text', subject: 'text', course: 'text' });
bookSchema.index({ seller: 1, status: 1 });
bookSchema.index({ price: 1 });

module.exports = mongoose.model("Book", bookSchema);