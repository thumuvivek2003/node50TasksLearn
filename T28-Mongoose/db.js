// db.js
const mongoose = require('mongoose');

const uri = "mongodb://127.0.0.1:27017/myDatabase"; // local
// const uri = "mongodb+srv://<username>:<password>@cluster0.mongodb.net/myDatabase"; // Atlas

mongoose.connect(uri, { 
    useNewUrlParser: true, 
    useUnifiedTopology: true 
})
.then(() => console.log("✅ Connected to MongoDB via Mongoose"))
.catch(err => console.error("❌ Connection error:", err));
