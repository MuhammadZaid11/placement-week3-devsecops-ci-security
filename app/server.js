
const http = require("node:http");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
    res.setHeader("Content-Type", "application/json");

    if (req.url === "/health") {
        res.writeHead(200);
        res.end(JSON.stringify({
            status: "healthy",
            service: "placement-devsecops-lab"
        }));
        return;
    }

    if (req.url === "/") {
        res.writeHead(200);
        res.end(JSON.stringify({
            message: "DevSecOps CI/CD Security Lab is running"
        }));
        return;
    }

    res.writeHead(404);
    res.end(JSON.stringify({
        error: "Not Found"
    }));
});

server.listen(PORT, "127.0.0.1", () => {
    console.log(`Server running on port ${PORT}`);
});
