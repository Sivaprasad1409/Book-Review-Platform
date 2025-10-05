require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

// --- 1. IMPORT YOUR NEW ROUTES HERE ---
const userRoutes = require('./routes/userRoutes.js');
const bookRoutes = require('./routes/bookRoutes.js');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: "Welcome to the Book Review Platform API!" });
});

// --- 2. TELL EXPRESS TO USE YOUR ROUTES HERE ---
// Any request starting with '/api/users' will now be handled by your userRoutes file.
app.use('/api/users', userRoutes);
app.use('/api/books', bookRoutes);


const PORT = process.env.PORT || 5000;
const url=process.env.MONGO_URI
console.log(url,PORT)

// --- MongoDB Connection ---
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('App connected to the database.');
    // We only want the server to run if the database connection is successful.
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.log('Database connection error:', error);
  });