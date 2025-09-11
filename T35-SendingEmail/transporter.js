// mail.js
const nodemailer = require("nodemailer");

// Create transporter
const transporter = nodemailer.createTransport({
  service: "gmail", // you can also use 'yahoo', 'outlook' or custom SMTP
  auth: {
    user: "yourEmail@gmail.com",        // your email
    pass: "yourAppPassword"             // app password (not normal password!)
  }
});

module.exports = transporter;
