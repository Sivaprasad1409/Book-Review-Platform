const express = require('express');
const router = express.Router({ mergeParams: true });
const { addReview } = require('../controllers/reviewController.js');
const { protect } = require('../middleware/authMiddleware.js');

router.route('/').post(protect, addReview);

module.exports = router;
