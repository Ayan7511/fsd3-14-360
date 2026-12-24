import http from "node:http";

const PORT = Number(process.env.PORT) || 5001;

const sendJson = (res, statusCode, payload) => {
  res.writeHead(statusCode, { "content-type": "application/json" });
  res.end(JSON.stringify(payload));
};

const server = http.createServer((req, res) => {
  if (req.url === "/" && req.method === "GET") {
    return sendJson(res, 200, {
      message: "Lab 7 backend API is running",
      endpoints: ["/api/health"],
    });
  }

  if (req.url === "/api/health" && req.method === "GET") {
    return sendJson(res, 200, {
      status: "ok",
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    });
  }

  return sendJson(res, 404, { error: "Route not found" });
});

server.listen(PORT, () => {
  console.log(`Lab 7 backend running at port ${PORT}`);
});
