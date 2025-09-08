const express = require("express");
const app = express();
const morgan = require("morgan");


// Middleware 1: Logger
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next(); // pass to the next middleware
});

// Middleware 2: Add timestamp
app.use((req, res, next) => {
  req.requestTime = new Date();
  next();
});

app.use(morgan("dev"));

// Route
app.get("/", (req, res) => {
  res.send(`Hello! Request received at: ${req.requestTime}`);
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
