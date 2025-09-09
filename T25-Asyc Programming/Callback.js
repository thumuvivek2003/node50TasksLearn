const fs = require("fs");

console.log("Start");

// Asynchronous read
fs.readFile("example.txt", "utf8", (err, data) => {
  if (err) {
    return console.error("Error reading file:", err);
  }
  console.log("File content:", data);
});

console.log("End");
