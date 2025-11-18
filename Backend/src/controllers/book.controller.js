// controllers/book.controller.js
const Book = require("../models/book.model");
const User = require("../models/user.model");
const mongoose = require("mongoose");
const { uploadToCloudinary, deleteFromCloudinary } = require("../Utils/cloudinaryHelper");

// Create a new book
const createBook = async (req, res) => {
  try {
    const {
      title,
      author,
      isbn,
      edition,
      publisher,
      language,
      pages,
      subject,
      course,
      semester,
      price,
      originalPrice,
      condition,
      conditionDetails,
      description,
      features,
    } = req.body;

    // Validate required fields
    if (!title || !author || !subject || !course || !semester || !price || !originalPrice || !condition || !description) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields",
      });
    }

    // Validate images from multer
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide at least one image",
      });
    }

    // Upload images to Cloudinary
    const imageUploadPromises = req.files.map(file => 
      uploadToCloudinary(file.buffer, 'books')
    );
    
    const uploadedImageUrls = await Promise.all(imageUploadPromises);

    // Parse features if it's a string
    let parsedFeatures = features;
    if (typeof features === 'string') {
      try {
        parsedFeatures = JSON.parse(features);
      } catch (e) {
        parsedFeatures = features ? [features] : [];
      }
    }

    // Create book
    const book = await Book.create({
      title,
      author,
      isbn,
      edition,
      publisher,
      language,
      pages: pages ? Number(pages) : undefined,
      subject,
      course,
      semester,
      price: Number(price),
      originalPrice: Number(originalPrice),
      condition,
      conditionDetails,
      description,
      features: parsedFeatures || [],
      images: uploadedImageUrls,
      seller: req.user.id, // From auth middleware
    });

    // Populate seller details
    await book.populate("seller", "fullName email phone college profilePic rating totalSales verified");

    res.status(201).json({
      success: true,
      message: "Book created successfully",
      book,
    });
  } catch (error) {
    console.error("Create book error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to create book",
      error: error.message,
    });
  }
};

// Update book
const updateBook = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate book ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid book ID",
      });
    }

    // Find book
    const book = await Book.findById(id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    // Check if user is the seller
    if (book.seller.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to update this book",
      });
    }

    // Check if book is already sold
    if (book.status === "sold") {
      return res.status(400).json({
        success: false,
        message: "Cannot update a sold book",
      });
    }

    // Prepare update data
    const updateData = { ...req.body };
    
    // Parse features if it's a string
    if (updateData.features && typeof updateData.features === 'string') {
      try {
        updateData.features = JSON.parse(updateData.features);
      } catch (e) {
        updateData.features = [updateData.features];
      }
    }

    // Handle image updates if new images are provided
    if (req.files && req.files.length > 0) {
      // Upload new images to Cloudinary
      const imageUploadPromises = req.files.map(file => 
        uploadToCloudinary(file.buffer, 'books')
      );
      
      const uploadedImageUrls = await Promise.all(imageUploadPromises);
      updateData.images = uploadedImageUrls;
      
      // Optionally delete old images from Cloudinary
      if (book.images && book.images.length > 0) {
        for (const imageUrl of book.images) {
          try {
            await deleteFromCloudinary(imageUrl);
          } catch (err) {
            console.error("Error deleting old image:", err);
          }
        }
      }
    } else if (updateData.images && typeof updateData.images === 'string') {
      // If images are provided as string (URLs), parse them
      try {
        updateData.images = JSON.parse(updateData.images);
      } catch (e) {
        updateData.images = [updateData.images];
      }
    }

    // Convert numeric fields if they exist
    if (updateData.price) updateData.price = Number(updateData.price);
    if (updateData.originalPrice) updateData.originalPrice = Number(updateData.originalPrice);
    if (updateData.pages) updateData.pages = Number(updateData.pages);

    // Update book
    const updatedBook = await Book.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true, runValidators: true }
    ).populate("seller", "fullName email phone college profilePic rating totalSales verified");

    res.status(200).json({
      success: true,
      message: "Book updated successfully",
      book: updatedBook,
    });
  } catch (error) {
    console.error("Update book error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update book",
      error: error.message,
    });
  }
};

// Delete book
const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate book ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid book ID",
      });
    }

    // Find book
    const book = await Book.findById(id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    // Check if user is the seller
    if (book.seller.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to delete this book",
      });
    }

    // Check if book is sold or reserved
    if (book.status === "sold" || book.status === "reserved") {
      return res.status(400).json({
        success: false,
        message: `Cannot delete a ${book.status} book`,
      });
    }

    // Delete images from Cloudinary
    if (book.images && book.images.length > 0) {
      for (const imageUrl of book.images) {
        try {
          await deleteFromCloudinary(imageUrl);
        } catch (err) {
          console.error("Error deleting image from Cloudinary:", err);
        }
      }
    }

    // Delete book
    await Book.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Book deleted successfully",
    });
  } catch (error) {
    console.error("Delete book error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete book",
      error: error.message,
    });
  }
};

// Get book by ID
const getBookById = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate book ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid book ID",
      });
    }

    // Find book and populate seller details
    const book = await Book.findById(id).populate(
      "seller",
      "fullName email phone college profilePic rating totalSales verified memberSince address"
    );

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    // Increment view count (removed views field since not in schema)
    // If you want to add views, add it to your Book schema

    res.status(200).json({
      success: true,
      book,
    });
  } catch (error) {
    console.error("Get book error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch book",
      error: error.message,
    });
  }
};

// Get all books with filters and pagination
const getAllBooks = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 12,
      search,
      subject,
      course,
      semester,
      condition,
      minPrice,
      maxPrice,
      sortBy = "createdAt",
      order = "desc",
      status = "available",
      seller,
    } = req.query;

    // Build query
    const query = {};

    // Status filter (default to available)
    if (status) {
      query.status = status;
    }

    // Search filter
    if (search) {
      query.$text = { $search: search };
    }

    // Subject filter
    if (subject) {
      query.subject = subject;
    }

    // Course filter
    if (course) {
      query.course = course;
    }

    // Semester filter
    if (semester) {
      query.semester = semester;
    }

    // Condition filter
    if (condition) {
      query.condition = condition;
    }

    // Price range filter
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    // Seller filter
    if (seller && mongoose.Types.ObjectId.isValid(seller)) {
      query.seller = seller;
    }

    // Sort options
    const sortOptions = {};
    sortOptions[sortBy] = order === "asc" ? 1 : -1;

    // Pagination
    const skip = (Number(page) - 1) * Number(limit);

    // Execute query
    const books = await Book.find(query)
      .populate("seller", "fullName profilePic rating totalSales verified college")
      .sort(sortOptions)
      .skip(skip)
      .limit(Number(limit));

    // Get total count
    const total = await Book.countDocuments(query);

    res.status(200).json({
      success: true,
      books,
      pagination: {
        total,
        page: Number(page),
        limit: Number(limit),
        pages: Math.ceil(total / Number(limit)),
      },
    });
  } catch (error) {
    console.error("Get all books error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch books",
      error: error.message,
    });
  }
};

// Get books by seller (for seller dashboard)
const getMyBooks = async (req, res) => {
  try {
    const { status } = req.query;
    
    const query = { seller: req.user.id };
    
    if (status) {
      query.status = status;
    }

    const books = await Book.find(query).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: books.length,
      books,
    });
  } catch (error) {
    console.error("Get my books error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch your books",
      error: error.message,
    });
  }
};

// Get related books
const getRelatedBooks = async (req, res) => {
  try {
    const { id } = req.params;
    const { limit = 4 } = req.query;

    // Get the book
    const book = await Book.findById(id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    // Find related books based on subject and course
    const relatedBooks = await Book.find({
      _id: { $ne: id }, // Exclude current book
      status: "available",
      $or: [
        { subject: book.subject },
        { course: book.course },
        { semester: book.semester },
      ],
    })
      .populate("seller", "fullName profilePic rating verified")
      .limit(Number(limit))
      .sort({ averageRating: -1 });

    res.status(200).json({
      success: true,
      books: relatedBooks,
    });
  } catch (error) {
    console.error("Get related books error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch related books",
      error: error.message,
    });
  }
};

// Toggle book status (active/inactive)
const toggleBookStatus = async (req, res) => {
  try {
    const { id } = req.params;

    const book = await Book.findById(id);

    if (!book) {
      return res.status(404).json({
        success: false,
        message: "Book not found",
      });
    }

    // Check if user is the seller
    if (book.seller.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to update this book",
      });
    }

    // Cannot toggle if sold
    if (book.status === "sold") {
      return res.status(400).json({
        success: false,
        message: "Cannot change status of a sold book",
      });
    }

    // Toggle between available and inactive
    book.status = book.status === "available" ? "inactive" : "available";
    await book.save();

    res.status(200).json({
      success: true,
      message: `Book marked as ${book.status}`,
      book,
    });
  } catch (error) {
    console.error("Toggle book status error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update book status",
      error: error.message,
    });
  }
};

module.exports = {
  createBook,
  updateBook,
  deleteBook,
  getBookById,
  getAllBooks,
  getMyBooks,
  getRelatedBooks,
  toggleBookStatus,
};