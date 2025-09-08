const http = require('http');

const users = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
];

const server = http.createServer((req, res) => {
  if (req.url === '/users') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.write(JSON.stringify(users));
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.write('Route Not Found');
  }
  res.end();
});

const server2 = http.createServer((req, res) => {
    if (req.url === '/users') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.write(JSON.stringify(users));
    } else {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.write('Route Not Found');
    }
    res.end();
  });

server.listen(5000, () => console.log('Server running at http://localhost:5000'));
server2.listen(3000, () => console.log('Server running at http://localhost:5000'));