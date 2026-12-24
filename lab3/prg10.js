import http from "node:http";

const server = http.createServer((req, res) => {
    res.setHeader("content-type", "text/html; charset=utf-8");
    if (req.url === "/" && req.method === "GET") {
        res.end("<h1>Products details</h1>");
        return;
    }

    res.statusCode = 404;
    res.end("<h1>404 Not Found</h1>");
});

const PORT = Number(process.env.PORT) || 3000;
server.listen(PORT, () => console.log(`prg10 is running at port ${PORT}`));
