const fs = require('fs');
fs.unlinkSync('example2.txt'); // Sync
fs.unlink('example2.txt', (err) => { // Async
    if(err) console.error(err);
    else console.log("File deleted!");
});
