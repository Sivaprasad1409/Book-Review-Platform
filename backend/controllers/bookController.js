const Book = require('../models/Book.js');

// @desc    Get all books with pagination
// @route   GET /api/books
// @access  Public
const getBooks = async (req, res) => {
    const pageSize = 5; // 5 books per page
    const page = Number(req.query.page) || 1;

    const count = await Book.countDocuments();
    const books = await Book.find()
        .limit(pageSize)
        .skip(pageSize * (page - 1));

    res.json({ books, page, pages: Math.ceil(count / pageSize) });
};

// @desc    Add a new book
// @route   POST /api/books
// @access  Private
const addBook = async (req, res) => {
    const { title, author, description, genre, year } = req.body;

    const book = new Book({
        title,
        author,
        description,
        genre,
        year,
        addedBy: req.user._id, // req.user is from our protect middleware
    });

    const createdBook = await book.save();
    res.status(201).json(createdBook);
};

// @desc    Get a single book by ID
// @route   GET /api/books/:id
// @access  Public
const getBookById = async (req, res) => {
    const book = await Book.findById(req.params.id);
    if (book) {
        res.json(book);
    } else {
        res.status(404).json({ message: 'Book not found' });
    }
};

// @desc    Update a book
// @route   PUT /api/books/:id
// @access  Private
const updateBook = async (req, res) => {
    const { title, author, description, genre, year } = req.body;
    const book = await Book.findById(req.params.id);

    if (book) {
        // Security check: Make sure the logged-in user is the one who added the book
        if (book.addedBy.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'User not authorized' });
        }
        
        book.title = title;
        book.author = author;
        book.description = description;
        book.genre = genre;
        book.year = year;

        const updatedBook = await book.save();
        res.json(updatedBook);
    } else {
        res.status(404).json({ message: 'Book not found' });
    }
};

// @desc    Delete a book
// @route   DELETE /api/books/:id
// @access  Private
const deleteBook = async (req, res) => {
    const book = await Book.findById(req.params.id);

    if (book) {
        // Security check
        if (book.addedBy.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'User not authorized' });
        }

        await book.deleteOne();
        res.json({ message: 'Book removed' });
    } else {
        res.status(404).json({ message: 'Book not found' });
    }
};

module.exports = { getBooks, addBook, getBookById, updateBook, deleteBook }; 
