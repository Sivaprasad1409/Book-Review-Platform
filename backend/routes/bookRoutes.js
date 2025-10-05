const express = require('express');
const router = express.Router();
const {
    getBooks,
    addBook,
    getBookById,
    updateBook,
    deleteBook,
} = require('../controllers/bookController.js');
const { protect } = require('../middleware/authMiddleware.js');
const reviewRouter = require('./reviewRoutes.js');

// Re-route into other route handlers
router.use('/:bookId/reviews', reviewRouter);

// Routes for getting all books and adding a new book
router.route('/').get(getBooks).post(protect, addBook);

// Routes for getting, updating, and deleting a single book by its ID
router.route('/:id').get(getBookById).put(protect, updateBook).delete(protect, deleteBook);

module.exports = router; 
