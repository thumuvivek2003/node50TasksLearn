// nonSyncWrite.js

const fs = require('fs');
fs.writeFile('example2.txt', 'Hello, Node.js FS Module!', (err) => {
    if(err) {
        console.error("Error writing file:", err);
    } else {
        console.log("File written successfully!");
    }
});