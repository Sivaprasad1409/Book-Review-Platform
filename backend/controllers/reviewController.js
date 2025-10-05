const Review = require('../models/Review.js');
const Book = require('../models/Book.js');

// @desc    Add a review to a book
// @route   POST /api/books/:bookId/reviews
// @access  Private
const addReview = async (req, res) => {
    const { rating, reviewText } = req.body;
    const { bookId } = req.params;

    const book = await Book.findById(bookId);

    if (book) {
        // Check if the user has already reviewed this book
        const alreadyReviewed = await Review.findOne({
            bookId: bookId,
            userId: req.user._id,
        });

        if (alreadyReviewed) {
            return res.status(400).json({ message: 'You have already reviewed this book' });
        }

        const review = new Review({
            rating: Number(rating),
            reviewText,
            userId: req.user._id,
            bookId: bookId,
        });

        await review.save();
        res.status(201).json({ message: 'Review added' });
    } else {
        res.status(404).json({ message: 'Book not found' });
    }
};

module.exports = { addReview }; 
