import http from "node:http";

const products = [
    { id: 1, name: "mobile", price: 2000 },
    { id: 2, name: "duster", price: 10 },
];

const sendJson = (res, statusCode, payload) => {
    res.writeHead(statusCode, { "content-type": "application/json" });
    res.end(JSON.stringify(payload));
};

const server = http.createServer((req, res) => {
    if (req.url === "/" && req.method === "GET") {
        res.writeHead(200, { "content-type": "text/plain" });
        res.end("home page");
    } else if (req.url === "/product" && req.method === "GET") {
        sendJson(res, 200, products);
    } else if (req.url === "/product" && req.method === "POST") {
        let body = "";
        req.on("data", (chunk) => {
            body += chunk;
        });

        req.on("end", () => {
            try {
                const newProduct = body ? JSON.parse(body) : null;
                if (!newProduct || !newProduct.name) {
                    sendJson(res, 400, { error: "Invalid product payload" });
                    return;
                }
                products.push(newProduct);
                sendJson(res, 201, { msg: "product added", product: newProduct });
            } catch {
                sendJson(res, 400, { error: "Malformed JSON body" });
            }
        });
    } else if (req.url === "/product" && req.method === "PUT") {
        res.writeHead(200, { "content-type": "text/plain" });
        res.end("update product");
    } else if (req.url === "/product" && req.method === "DELETE") {
        res.writeHead(200, { "content-type": "text/plain" });
        res.end("remove product");
    } else {
        sendJson(res, 404, { error: "not found" });
    }
});

const PORT = Number(process.env.PORT) || 3000;
server.listen(PORT, () => console.log(`prg11 is running at port ${PORT}`));
