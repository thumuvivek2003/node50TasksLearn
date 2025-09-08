const express = require("express");
const bodyParser = require("body-parser");
const users = require("./data");

const app = express();
const port = 3000;

// Middleware
app.use(bodyParser.json()); // To parse JSON request body

// --- CRUD Routes ---

// READ all users
app.get("/api/users", (req, res) => {
  res.json(users);
});

// READ single user
app.get("/api/users/:id", (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
});

// CREATE a new user
app.post("/api/users", (req, res) => {
  const { name, age } = req.body;
  const newUser = { id: users.length + 1, name, age };
  users.push(newUser);
  res.status(201).json(newUser);
});

// UPDATE a user
app.put("/api/users/:id", (req, res) => {
  const user = users.find(u => u.id === parseInt(req.params.id));
  if (!user) return res.status(404).json({ message: "User not found" });
  const { name, age } = req.body;
  user.name = name !== undefined ? name : user.name;
  user.age = age !== undefined ? age : user.age;
  res.json(user);
});

// DELETE a user
app.delete("/api/users/:id", (req, res) => {
  const index = users.findIndex(u => u.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: "User not found" });
  const deletedUser = users.splice(index, 1);
  res.json(deletedUser);
});

// Start server
app.listen(port, () => {
  console.log(`REST API running at http://localhost:${port}`);
});
