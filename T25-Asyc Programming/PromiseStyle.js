const fs = require("fs").promises;

console.log("Start");

fs.readFile("example.txt", "utf8")
  .then((data) => {
    console.log("File content:", data);
  })
  .catch((err) => {
    console.error("Error:", err);
  });

console.log("End");
