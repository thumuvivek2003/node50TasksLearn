const express = require("express");
const app = express();
const port = 3000;

// Serve static files from "public" folder
app.use(express.static(__dirname + "/public"));
// app.use("/static", express.static(__dirname + "/public"));

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
