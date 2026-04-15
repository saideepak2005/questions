// server.js
const http = require('http');

const server = http.createServer((req, res) => {

    if (req.url === "/") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end("<h1>Home Page</h1>");
    }

    else if (req.url === "/text") {
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end("This is plain text");
    }

    else if (req.url === "/json") {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ name: "Sai", age: 21 }));
    }

    else {
        res.writeHead(404);
        res.end("Page Not Found");
    }
});

server.listen(3000, () => console.log("Server running on port 3000"));