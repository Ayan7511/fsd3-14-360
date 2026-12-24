import http from "http";

const server = http.createServer((req, res) => {
    console.log("Welcome to Node JS");
    console.log("URL:", req.url);
    console.log("Method:", req.method);
    console.log("Host:", req.headers.host);
    console.log("Client:", req.socket.remoteAddress, req.socket.remotePort);

    res.writeHead(200, { "content-type": "text/plain" });
    res.end("hello ji");
});

const PORT = Number(process.env.PORT) || 3690;
server.listen(PORT, () => {
    console.log(`Server is running at port ${PORT}`);
});