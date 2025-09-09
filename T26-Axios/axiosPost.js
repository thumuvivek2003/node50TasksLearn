const axios = require("axios");

async function createPost() {
  try {
    const response = await axios.post(
      "https://jsonplaceholder.typicode.com/posts",
      {
        title: "My First Post",
        body: "Learning Axios in Node.js",
        userId: 1
      }
    );
    console.log("Post Created:", response.data);
  } catch (error) {
    console.error("Error creating post:", error.message);
  }
}

createPost();
