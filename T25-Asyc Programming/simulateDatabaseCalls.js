function fakeDBCall(userId) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (userId > 0) {
                resolve({ id: userId, name: "User " + userId });
            } else {
                reject("Invalid userId");
            }
        }, 1000);
    });
}

async function getUser(userId) {
    try {
        console.log("Fetching user...");
        const user = await fakeDBCall(userId);
        console.log("User:", user);
    } catch (err) {
        console.error("Error:", err);
    }
}

getUser(1);   // ✅ Success
getUser(1);   // ✅ Success
getUser(1);   // ✅ Success
getUser(1);   // ✅ Success
getUser(1);   // ✅ Success

getUser(-5);  // ❌ Error
