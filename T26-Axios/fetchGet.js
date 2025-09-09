// In Node.js v18+ (fetch is built-in)
async function getUser() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
    const data = await response.json();  // convert response to JSON
    console.log("User Data:", data);
  } catch (error) {
    console.error("Error fetching user:", error.message);
  }
}

getUser();
