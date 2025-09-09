const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());

app.get("/api/async-data/:id", async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) throw { status: 400, message: "Invalid ID" };

    // Simulate async DB fetch
    const data = await fakeDBFetch(id);
    res.json(data);
  } catch (err) {
    next(err); // Forward error to middleware
  }
});

// Fake async function
function fakeDBFetch(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id > 100) reject({ status: 404, message: "Data not found" });
      else resolve({ id, name: "Fetched Data" });
    }, 500);
  });
}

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
