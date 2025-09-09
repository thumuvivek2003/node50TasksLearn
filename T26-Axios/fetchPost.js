async function createPost() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title: "My First Post",
        body: "Learning Fetch in Node.js",
        userId: 1
      }),
    });

    const data = await response.json();
    console.log("Post Created:", data);
  } catch (error) {
    console.error("Error creating post:", error.message);
  }
}

createPost();
