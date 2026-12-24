import http from "http";

const server = http.createServer((req, res) => {
    console.log("req.url :", req.url);
    res.setHeader("content-type", "text/html");
    if (req.url === "/") {
        res.end("<h1>Home Page</h1>");
    } else if (req.url === "/product") {
        res.end("<h1>Product Page</h1>");
    } else if (req.url === "/cart") {
        res.end("<h1>Product is added to cart</h1>");
    } else if (req.url === "/checkout") {
        res.end("<h1>Checkout Page</h1>");
    } else {
        res.statusCode = 404;
        res.end(`<h1>404, Not found</h1>
            <p>Page not found</p>
            <a href='/'>Home</a>`);
    }
});

const PORT = Number(process.env.PORT) || 4444;
server.listen(PORT, () => console.log(`Server is running at port ${PORT}`));