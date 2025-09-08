const myUrl = new URL('http://localhost:3000/products?id=101&category=books');

console.log(myUrl.hostname);  // localhost
console.log(myUrl.pathname);  // /products
console.log(myUrl.search);    // ?id=101&category=books
console.log(myUrl.searchParams.get('id'));       // 101
console.log(myUrl.searchParams.get('category')); // books
