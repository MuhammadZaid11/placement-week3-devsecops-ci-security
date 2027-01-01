
const { test } = require("node:test");
const assert = require("node:assert/strict");
const http = require("node:http");

const PORT = 3100;

test("API health endpoint returns healthy status", async () => {
    const server = http.createServer((req, res) => {
        res.setHeader("Content-Type", "application/json");

        if (req.url === "/health") {
            res.writeHead(200);
            res.end(JSON.stringify({ status: "healthy" }));
            return;
        }

        res.writeHead(404);
        res.end(JSON.stringify({ error: "Not Found" }));
    });

    await new Promise(resolve => server.listen(PORT, "127.0.0.1", resolve));

    try {
        const body = await new Promise((resolve, reject) => {
            const request = http.get(
                {
                    hostname: "127.0.0.1",
                    port: PORT,
                    path: "/health"
                },
                response => {
                    let data = "";
                    response.setEncoding("utf8");
                    response.on("data", chunk => data += chunk);
                    response.on("end", () => {
                        try {
                            assert.equal(response.statusCode, 200);
                            resolve(JSON.parse(data));
                        } catch (error) {
                            reject(error);
                        }
                    });
                }
            );

            request.on("error", reject);
        });

        assert.equal(body.status, "healthy");
    } finally {
        await new Promise((resolve, reject) => {
            server.close(error => error ? reject(error) : resolve());
        });
    }
});
