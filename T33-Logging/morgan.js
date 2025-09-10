// server.js
const express = require("express");
const morgan = require("morgan");

const app = express();

// Use morgan middleware
app.use(morgan("dev"));  // 'dev' gives concise colored output

// Routes
app.get("/", (req, res) => {
    setTim
  res.send("Hello, Morgan logging!");
});

app.listen(3000, () => console.log("Server running on port 3000"));
