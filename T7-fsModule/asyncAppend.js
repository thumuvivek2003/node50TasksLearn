const fs = require('fs');
fs.appendFile('example.txt', '\nAsync Append Text', (err) => {
    if(err) console.error(err);
    else console.log("Async append done!");
});
