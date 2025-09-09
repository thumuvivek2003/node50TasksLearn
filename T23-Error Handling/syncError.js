const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());

// --- Sample Route ---
app.get("/api/data/:id", (req, res, next) => {
  const id = parseInt(req.params.id);
  if (isNaN(id)) {
    // Forward error to middleware
    const err = new Error("Invalid ID. Must be a number.");
    err.status = 400;
    return next(err);
  }

  // Simulate fetching data
  const data = { id, name: "Sample Data" };
  res.json(data);
});


// --- 404 Handler (Route Not Found) ---
app.use((req, res, next) => {
  const err = new Error("Route Not Found");
  err.status = 404;
  next(err);
});

// --- Centralized Error Middleware ---
app.use((err, req, res, next) => {
  console.error(err.stack); // Log the error
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
