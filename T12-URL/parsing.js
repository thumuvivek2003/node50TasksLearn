const url = require('url');

const myUrl = url.parse('http://localhost:3000/products?id=101&category=books', true);

console.log(myUrl.hostname);   // localhost
console.log(myUrl.pathname);   // /products
console.log(myUrl.query);      // { id: '101', category: 'books' }
