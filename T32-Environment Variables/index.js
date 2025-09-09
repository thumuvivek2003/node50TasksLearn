const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

// Access variables from process.env
const PORT = process.env.PORT || 3000;
const DB_URL = process.env.DB_URL;

// Connect to MongoDB
mongoose.connect(DB_URL, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log("Database connected"))
    .catch(err => console.error("Database connection error:", err));

app.get('/', (req, res) => {
    res.send("Hello, Environment Variables!");
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
