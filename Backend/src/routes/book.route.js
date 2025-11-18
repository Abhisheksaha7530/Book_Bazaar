// routes/book.routes.js
const express = require("express");
const router = express.Router();
const {
  createBook,
  updateBook,
  deleteBook,
  getBookById,
  getAllBooks,
  getMyBooks,
  getRelatedBooks,
  toggleBookStatus,
} = require("../controllers/book.controller");
const { protect } = require("../middlewares/auth.middleware");
const { upload, handleMulterError } = require("../middlewares/upload.middleware");

// Public routes
router.get("/", getAllBooks);
router.get("/:id", getBookById);
router.get("/:id/related", getRelatedBooks);

// Protected routes (require authentication)
// Note: 'images' is the field name that should match your frontend form
router.post("/", protect, upload.array('images', 5), handleMulterError, createBook);

// For update, add multer middleware to handle new images
router.put("/:id", protect, upload.array('images', 5), handleMulterError, updateBook);

router.delete("/:id", protect, deleteBook);

// Note: This route should come BEFORE /:id to avoid conflicts
router.get("/seller/my-books", protect, getMyBooks);

router.patch("/:id/toggle-status", protect, toggleBookStatus);

module.exports = router;