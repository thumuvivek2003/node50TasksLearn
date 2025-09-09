const express = require("express");
const bodyParser = require("body-parser");
const { body, validationResult } = require("express-validator"); // 1. Import
const users = require("./data");

const app = express();
const port = 3000;

app.use(bodyParser.json());

// --- CREATE a new user with validation ---
app.post(
  "/api/users",
  [
    body("name")
      .notEmpty().withMessage("Name is required")
      .isLength({ min: 3 }).withMessage("Name must be at least 3 characters"),
    body("age")
      .notEmpty().withMessage("Age is required")
      .isInt({ min: 1, max: 120 }).withMessage("Age must be a valid number between 1-120")
  ],
  (req, res) => {
    // 2. Check validation results
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    // 3. If validation passes, create user
    const { name, age } = req.body;
    const newUser = { id: users.length + 1, name, age };
    users.push(newUser);
    res.status(201).json(newUser);
  }
);

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
