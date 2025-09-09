const express = require("express");
const app = express();
app.use(express.json());

let users = [
  { id: 1, name: "Alice", age: 25 },
  { id: 2, name: "Bob", age: 30 },
];

// GET all users
app.get("/api/users", (req, res) => {
  res.json(users);
});

// POST new user
app.post("/api/users", (req, res) => {
  const { name, age } = req.body;
  const newUser = { id: users.length + 1, name, age };
  users.push(newUser);
  res.status(201).json(newUser);
});

// DELETE a user
app.delete("/api/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  users = users.filter((u) => u.id !== id);
  res.json({ message: "User deleted" });
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
