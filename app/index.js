const http = require('http');

http.createServer((req, res) => {
  res.write("Hello from DevOps CI/CD Pipeline 🚀");
  res.end();
}).listen(3000);
