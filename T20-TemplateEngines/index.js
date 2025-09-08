const express = require("express");
const app = express();
const port = 3000;
const path = require('path');
// Set EJS as the template engine
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

// Routes
app.get("/", (req, res) => {
  res.render("index", { title: "Home Page", message: "Hello from EJS 🚀" });
});

app.get("/users", (req, res) => {
  const users = [
    { name: "Vivek", age: 22 },
    { name: "Ravi", age: 25 },
    { name: "Sneha", age: 21 }
  ];
  res.render("users", { users });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
