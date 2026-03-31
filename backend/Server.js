const http = require("http");

const server = http.createServer((req, res) => {
  console.log("Request received");
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("OK FROM NODE");
});

server.listen(5050, () => {
  console.log("Test server running on port 5050");
});
