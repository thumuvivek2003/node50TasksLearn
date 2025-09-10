// server.js
const express = require("express");
const logger = require("./logger");

const app = express();

app.get("/", (req, res) => {
  logger.info("Home route was accessed");
  res.send("Hello, Winston logging!");
});

app.get("/error", (req, res) => {
  logger.error("Something went wrong!");
  res.status(500).send("Error occurred!");
});

app.listen(3000, () => logger.info("Server started on port 3000"));
