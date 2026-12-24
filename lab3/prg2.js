import http from "http";

const server = http.createServer((req, res) => {
    res.writeHead(201, {
        "content-type": "text/html",
    });
    res.end("<h1>Welcome to Server</h1>");
});

const PORT = Number(process.env.PORT) || 3690;
server.listen(PORT, () => console.log(`Server is running at port ${PORT}`));