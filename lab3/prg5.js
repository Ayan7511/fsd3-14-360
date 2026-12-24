import http from "http";

const server = http.createServer((req, res) => {
    res.writeHead(200, { "content-type": "application/json" });
    const product = {
        name: "Mobile",
        price: 25000,
        discount: "10%",
        company: "Samsung",
    };
    res.end(JSON.stringify(product));
});

const PORT = Number(process.env.PORT) || 3000;
server.listen(PORT, () => console.log(`Server running at port ${PORT}`));