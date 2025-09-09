// app.js
const mongoose = require('mongoose');
const User = require('./models/User');

// Connect (same as before)
mongoose.connect("mongodb://127.0.0.1:27017/myDatabase")
.then(() => console.log("Connected"))
.catch(err => console.error(err));

async function run() {
    try {
        // Create a user
        const newUser = await User.create({
            name: "Alice",
            age: 25,
            email: "alice@example.com",
            skills: ["Node.js", "MongoDB"]
        });
        console.log("Created User:", newUser);

        // Find all users
        const users = await User.find();
        console.log("All Users:", users);

        // Update a user
        const updatedUser = await User.findOneAndUpdate(
            { name: "Alice" }, 
            { age: 26 }, 
            { new: true } // returns updated document
        );
        console.log("Updated User:", updatedUser);

        // Delete a user
        const deletedUser = await User.findOneAndDelete({ name: "Alice" });
        console.log("Deleted User:", deletedUser);

    } catch (err) {
        console.error(err);
    } finally {
        mongoose.connection.close();
    }
}

run();
