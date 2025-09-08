const fs = require('fs');
const data = fs.readFileSync(__dirname + '/hello.txt', 'utf-8'); // 'utf-8' to get string
console.log("File Content:", data);



fs.readFile('example2.txt', 'utf-8', (err, data) => {
    if(err) {
        console.error("Error reading file:", err);
    } else {
        console.log("File Content:", data);
    }
});
