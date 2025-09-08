const http = require('http');
const { URL } = require('url');

const server = http.createServer((req, res) => {
  const myUrl = new URL(req.url, `http://${req.headers.host}`);

  if (myUrl.pathname === '/products') {
    const id = myUrl.searchParams.get('id');
    const category = myUrl.searchParams.get('category');

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ id, category }));
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Route Not Found');
  }
});

server.listen(4000, () => {
  console.log('Server running at http://localhost:4000');
});
