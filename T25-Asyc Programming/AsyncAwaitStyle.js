const fs = require("fs").promises;

async function readFileExample() {
  try {
    console.log("Start");
    const data = await fs.readFile("example.txt", "utf8");
    console.log("File content:", data);
    console.log("End");
  } catch (err) {
    console.error("Error:", err);
  }
}

readFileExample();
