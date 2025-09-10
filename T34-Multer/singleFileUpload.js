// server.js
const express = require("express");
const multer = require("multer");
const path = require("path");

const app = express();

// Configure storage engine
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // files will be saved in 'uploads' folder
  },
  filename: (req, file, cb) => {
    // unique filename: filefieldname + timestamp + original extension
    cb(null, file.fieldname + "-" + Date.now() + path.extname(file.originalname));
  }
});

// Initialize upload middleware
const upload = multer({ storage: storage });

// Routes
app.get("/", (req, res) => {
  res.send(`
    <form action="/upload" method="POST" enctype="multipart/form-data">
      <input type="file" name="myFile" />
      <button type="submit">Upload</button>
    </form>
  `);
});

// Handle single file upload
app.post("/upload", upload.single("myFile"), (req, res) => {
  console.log(req.file); // file info
  res.send("File uploaded successfully!");
});

app.listen(3000, () => console.log("Server running on port 3000"));
