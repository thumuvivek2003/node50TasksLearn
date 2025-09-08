// import express
const express = require("express");

// create app
const app = express();

// define a route

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next(); // pass control to next middleware/route
});

app.get("/", (req, res) => {
    res.send("Hello Express.js 🚀");
});

app.get("/about", (req, res) => {
    res.send("About Page");
});

app.get("/contact", (req, res) => {
    res.send("Contact Page");
});



// start server
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
