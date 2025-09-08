const url = require('url');

const formatted = url.format({
  protocol: 'http',
  host: 'localhost:3000',
  pathname: '/products',
  query: { id: 101, category: 'books' }
});

console.log(formatted);
// Output: http://localhost:3000/products?id=101&category=books
