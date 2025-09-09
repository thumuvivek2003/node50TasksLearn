// dbConnect.js
const { MongoClient } = require("mongodb");

// Replace with your MongoDB URI
const uri = "mongodb://127.0.0.1:27017"; // for local
// const uri = "mongodb+srv://<username>:<password>@cluster0.mongodb.net/test"; // for Atlas

const client = new MongoClient(uri);

async function run() {
  try {
    // Connect the client
    await client.connect();
    console.log("✅ Connected to MongoDB");

    // Select DB & Collection
    const database = client.db("myDatabase");
    const users = database.collection("users");

    // Insert one document
    const result = await users.insertOne({ name: "Alice", age: 25 });
    console.log("Inserted ID:", result.insertedId);

    // Find documents
    const allUsers = await users.find().toArray();
    console.log("Users:", allUsers);

  } catch (err) {
    console.error("❌ Error:", err);
  } finally {
    await client.close();
  }
}

run();
