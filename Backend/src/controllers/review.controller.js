// src/controllers/review.controller.js
const Review = require('../models/review.model');
const Book = require('../models/book.model');
const User = require('../models/user.model');

// 🔹 helper: book ka avg rating update karo
async function recomputeBookRating(bookId) {
  const agg = await Review.aggregate([
    { $match: { type: 'book', book: bookId } },
    {
      $group: {
        _id: '$book',
        avgRating: { $avg: '$rating' },
        count: { $sum: 1 },
      },
    },
  ]);

  if (!agg.length) {
    await Book.findByIdAndUpdate(bookId, {
      averageRating: 0,
      totalReviews: 0,
    });
    return;
  }

  const { avgRating, count } = agg[0];
  await Book.findByIdAndUpdate(bookId, {
    averageRating: Math.round(avgRating * 10) / 10,
    totalReviews: count,
  });
}

// (optional) seller rating aggregate – agar user model me fields add karoge
async function recomputeSellerRating(sellerId) {
  if (!sellerId) return;

  const agg = await Review.aggregate([
    { $match: { type: 'seller', seller: sellerId } },
    {
      $group: {
        _id: '$seller',
        avgRating: { $avg: '$rating' },
        count: { $sum: 1 },
      },
    },
  ]);

  if (!agg.length) {
    await User.findByIdAndUpdate(sellerId, {
      averageRating: 0,
      totalReviews: 0,
    }).catch(() => {});
    return;
  }

  const { avgRating, count } = agg[0];
  await User.findByIdAndUpdate(sellerId, {
    averageRating: Math.round(avgRating * 10) / 10,
    totalReviews: count,
  }).catch(() => {});
}

// POST /api/v1/reviews
exports.createReview = async (req, res) => {
  try {
    const {
      type,
      rating,
      title,
      comment,
      bookId,
      sellerId,
      sellerName,
      userId,
    } = req.body;

    if (!type || !['book', 'seller'].includes(type)) {
      return res.status(400).json({
        success: false,
        message: 'type must be "book" or "seller"',
      });
    }

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: 'rating must be between 1 and 5',
      });
    }

    let reviewerDoc = null;
    if (userId) {
      reviewerDoc = await User.findById(userId).select('fullName email');
    }

    let reviewData = {
      type,
      rating,
      title,
      comment,
    };

    if (reviewerDoc) {
      reviewData.reviewer = reviewerDoc._id;
      reviewData.reviewerName = reviewerDoc.fullName || reviewerDoc.email;
    }

    // ---------- Book review ----------
    if (type === 'book') {
      if (!bookId) {
        return res.status(400).json({
          success: false,
          message: 'bookId is required for book reviews',
        });
      }

      const book = await Book.findById(bookId);
      if (!book) {
        return res.status(404).json({
          success: false,
          message: 'Book not found',
        });
      }

      reviewData.book = book._id;
      reviewData.bookTitle = book.title;
      reviewData.bookAuthor = book.author;
    }

    // ---------- Seller review ----------
    if (type === 'seller') {
      if (!sellerName && !sellerId) {
        return res.status(400).json({
          success: false,
          message: 'sellerName or sellerId is required for seller reviews',
        });
      }

      if (sellerId) {
        const sellerDoc = await User.findById(sellerId);
        if (sellerDoc) {
          reviewData.seller = sellerDoc._id;
          reviewData.sellerName = sellerDoc.fullName || sellerName;
        } else if (sellerName) {
          reviewData.sellerName = sellerName;
        }
      } else {
        reviewData.sellerName = sellerName;
      }
    }

    const review = await Review.create(reviewData);

    if (type === 'book' && review.book) {
      await recomputeBookRating(review.book);
    }
    if (type === 'seller' && review.seller) {
      await recomputeSellerRating(review.seller);
    }

    return res.status(201).json({
      success: true,
      message: 'Review submitted successfully',
      data: review,
    });
  } catch (err) {
    console.error('createReview error:', err);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: err.message,
    });
  }
};

// GET /api/v1/reviews/books?bookId=...
exports.getBookReviews = async (req, res) => {
  try {
    const { bookId } = req.query;
    const filter = { type: 'book' };
    if (bookId) filter.book = bookId;

    const reviews = await Review.find(filter)
      .sort({ createdAt: -1 })
      .lean();

    return res.json({
      success: true,
      data: reviews,
    });
  } catch (err) {
    console.error('getBookReviews error:', err);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};

// GET /api/v1/reviews/sellers?sellerId=...
exports.getSellerReviews = async (req, res) => {
  try {
    const { sellerId } = req.query;
    const filter = { type: 'seller' };
    if (sellerId) filter.seller = sellerId;

    const reviews = await Review.find(filter)
      .sort({ createdAt: -1 })
      .lean();

    return res.json({
      success: true,
      data: reviews,
    });
  } catch (err) {
    console.error('getSellerReviews error:', err);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};

// POST /api/v1/reviews/:id/helpful
exports.markHelpful = async (req, res) => {
  try {
    const { id } = req.params;

    const review = await Review.findByIdAndUpdate(
      id,
      { $inc: { helpfulCount: 1 } },
      { new: true }
    );

    if (!review) {
      return res.status(404).json({
        success: false,
        message: 'Review not found',
      });
    }

    return res.json({
      success: true,
      data: review,
    });
  } catch (err) {
    console.error('markHelpful error:', err);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};
