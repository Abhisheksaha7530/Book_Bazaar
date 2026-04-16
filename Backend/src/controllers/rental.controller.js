// src/controllers/rental.controller.js
const Rental = require('../models/Rental');
const Book = require('../models/book.model');
const User = require('../models/user.model');

/// Create a new rental
// POST /api/v1/rentals
// body: { bookId, userId, depositAmount?, rentalDays }
exports.createRental = async (req, res) => {
  try {
    const { bookId, userId, depositAmount, rentalDays } = req.body;

    if (!bookId || !userId || !rentalDays) {
      return res.status(400).json({
        success: false,
        message: 'bookId, userId and rentalDays are required',
      });
    }

    // 1️⃣ Check book
    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found',
      });
    }

    // 2️⃣ Check user
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    if (book.status !== 'available') {
      return res.status(400).json({
        success: false,
        message: 'Book is not available for rent',
      });
    }

    // 3️⃣ Rent price logic
    const days = Number(rentalDays);
    const rentedAt = new Date();

    // 10% of price per day, minimum ₹10
    const rentPerDay = Math.max(Math.round(book.price * 0.1), 10);
    const totalRent = rentPerDay * days;

    const dueDate = new Date(rentedAt);
    dueDate.setDate(dueDate.getDate() + days);

    const rentalData = {
      book: bookId,
      renter: userId,
      rentPerDay,
      rentalDays: days,
      totalRent,
      rentedAt,
      dueDate,
      status: 'active',
    };

    // optional: depositAmount agar schema me ho
    if (depositAmount !== undefined) {
      rentalData.depositAmount = Number(depositAmount);
    }

    const rental = await Rental.create(rentalData);

    // mark book as reserved so it doesn’t show as available
    book.status = 'reserved';
    await book.save();

    return res.status(201).json({
      success: true,
      message: 'Book rented successfully',
      data: rental,
    });
  } catch (err) {
    console.error('createRental error:', err);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: err.message,
    });
  }
};

/// Get all rentals (temporary admin/debug endpoint)
// GET /api/v1/rentals
exports.getAllRentals = async (_req, res) => {
  try {
    const rentals = await Rental.find()
      .populate('book', 'title author price')
      .populate('renter', 'fullName email');

    return res.json({
      success: true,
      data: rentals,
    });
  } catch (err) {
    console.error('getAllRentals error:', err);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};

/// Get rentals for a particular user
// GET /api/v1/rentals/my?userId=...
exports.getUserRentals = async (req, res) => {
  try {
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({
        success: false,
        message: 'userId query param is required',
      });
    }

    const rentals = await Rental.find({ renter: userId })
      .populate('book', 'title author price')
      // ⚠️ yahan tum pehle startDate use kar rahe the
      // schema me rentedAt hai, isliye usi pe sort karo
      .sort({ rentedAt: -1 });

    return res.json({
      success: true,
      data: rentals,
    });
  } catch (err) {
    console.error('getUserRentals error:', err);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
    });
  }
};

/// Return a rented book + late fine calculation
// PATCH /api/v1/rentals/:id/return
exports.returnRental = async (req, res) => {
  try {
    const { id } = req.params; // rental id

    // 1️⃣ Rental + Book load
    const rental = await Rental.findById(id).populate('book');

    if (!rental) {
      return res.status(404).json({
        success: false,
        message: 'Rental not found',
      });
    }

    if (rental.status !== 'active') {
      return res.status(400).json({
        success: false,
        message: 'This rental is already returned or closed',
      });
    }

    const now = new Date();
    rental.returnedAt = now;

    // 2️⃣ Late fine logic
    let lateDays = 0;
    let lateFee = 0;

    if (rental.dueDate && now > rental.dueDate) {
      const diffMs = now.getTime() - rental.dueDate.getTime();
      lateDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

      // Example: 50% of rentPerDay as fine per late day
      const lateFeePerDay = Math.round(rental.rentPerDay * 0.5);
      lateFee = lateDays * lateFeePerDay;

      rental.status = 'late';
    } else {
      rental.status = 'returned';
    }

    await rental.save();

    // 3️⃣ Book ko wapas available kar do
    if (rental.book) {
      rental.book.status = 'available';
      await rental.book.save();
    }

    return res.status(200).json({
      success: true,
      message: 'Book returned successfully',
      data: {
        rental,
        lateDays,
        lateFee,
      },
    });
  } catch (err) {
    console.error('returnRental error:', err);
    return res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: err.message,
    });
  }
};
