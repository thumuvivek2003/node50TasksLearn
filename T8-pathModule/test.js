const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'files', 'files','example.txt');

// Write file safely
fs.writeFileSync(filePath, 'Hello, Path Module!');

// Read file safely
const content = fs.readFileSync(filePath, 'utf-8');
console.log(content);
