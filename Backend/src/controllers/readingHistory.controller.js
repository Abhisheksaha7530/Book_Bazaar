// src/controllers/readingHistory.controller.js
const ReadingHistory = require('../models/readingHistory.model');
const Book = require('../models/book.model');
const User = require('../models/user.model');

// POST /api/v1/history
// body: { userId, bookId, eventType }
exports.addHistory = async (req, res) => {
  try {
    const { userId, bookId, eventType } = req.body;

    if (!userId || !bookId) {
      return res.status(400).json({
        success: false,
        message: 'userId and bookId are required',
      });
    }

    const user = await User.findById(userId).select('_id');
    const book = await Book.findById(bookId).select('_id');

    if (!user || !book) {
      return res.status(404).json({
        success: false,
        message: 'User or Book not found',
      });
    }

    let weight = 1;
    switch (eventType) {
      case 'wishlist':
        weight = 2;
        break;
      case 'rented':
      case 'purchased':
        weight = 4;
        break;
      case 'reviewed':
        weight = 3;
        break;
      default:
        weight = 1;
    }

    const history = await ReadingHistory.create({
      user: user._id,
      book: book._id,
      eventType: eventType || 'view',
      weight,
    });

    return res.status(201).json({
      success: true,
      message: 'History recorded',
      data: history,
    });
  } catch (err) {
    console.error('addHistory error:', err);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: err.message,
    });
  }
};

// GET /api/v1/history/my?userId=...
// -> user ke sare history items + sirf book IDs (recommendations ke liye)
exports.getUserHistory = async (req, res) => {
  try {
    const { userId, limit } = req.query;

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: 'userId is required',
      });
    }

    const max = Math.min(Number(limit) || 100, 300);

    const items = await ReadingHistory.find({ user: userId })
      .sort({ createdAt: -1 })
      .limit(max)
      .populate('book', 'title author subject course price');

    return res.json({
      success: true,
      data: items,
    });
  } catch (err) {
    console.error('getUserHistory error:', err);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: err.message,
    });
  }
};

// GET /api/v1/history/book-ids?userId=...
// -> sirf unique bookIds + approximate weight
exports.getUserHistoryBookIds = async (req, res) => {
  try {
    const { userId } = req.query;
    if (!userId) {
      return res.status(400).json({
        success: false,
        message: 'userId is required',
      });
    }

    const agg = await ReadingHistory.aggregate([
      { $match: { user: new require('mongoose').Types.ObjectId(userId) } },
      {
        $group: {
          _id: '$book',
          totalWeight: { $sum: '$weight' },
          lastEvent: { $max: '$createdAt' },
        },
      },
      { $sort: { totalWeight: -1, lastEvent: -1 } },
    ]);

    return res.json({
      success: true,
      data: agg.map((a) => ({
        bookId: String(a._id),
        weight: a.totalWeight,
      })),
    });
  } catch (err) {
    console.error('getUserHistoryBookIds error:', err);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: err.message,
    });
  }
};
