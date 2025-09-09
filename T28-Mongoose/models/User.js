// models/User.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    age: { type: Number, min: 0 },
    email: { type: String, required: true, unique: true },
    skills: [String], // array of strings
}, { timestamps: true }); // automatically adds createdAt & updatedAt

module.exports = mongoose.model('User', userSchema);
