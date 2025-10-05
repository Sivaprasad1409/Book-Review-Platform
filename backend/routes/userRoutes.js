const express = require('express');
const router = express.Router();
const { registerUser, loginUser } = require('../controllers/userController.js');

// Define the registration route
router.post('/register', registerUser);

// We will add the login route here later...
router.post('/login', loginUser);

module.exports = router;
