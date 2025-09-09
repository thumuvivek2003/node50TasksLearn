const axios = require("axios");

async function getUser() {
  try {
    const response = await axios.get("https://jsonplaceholder.typicode.com/users/1");
    console.log("User Data:", response.data);
  } catch (error) {
    console.error("Error fetching user:", error.message);
  }
}

getUser();
