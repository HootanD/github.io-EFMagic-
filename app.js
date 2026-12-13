const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  const message = 'It works!\n';
  const version = `NodeJS ${process.versions.node}\n`;
  res.end(`${message}\n${version}`);
});

server.listen(process.env.PORT || 3000);
