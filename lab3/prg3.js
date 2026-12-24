import http from "http";

const server = http.createServer((req, res) => {
    res.setHeader("content-type", "text/html");
    if (req.url === "/") {
        res.end("<h1>Home Page</h1>");
    } else if (req.url === "/about") {
        res.end("<h2>About Us Page</h2>");
    } else if (req.url === "/product") {
        res.end(`<h1>Mobile Phone</h1>
                 <h2>Price : 25000</h2>
                 <p>Discount: 5%</p>
                 <a href='#'>Buy Now</a>`);
    } else {
        res.statusCode = 404;
        res.end(`<h1>404, Not Found</h1>
                 <p>Page not found</p>
                 <a href='/'>Home</a>`);
    }
});

const PORT = Number(process.env.PORT) || 3690;
server.listen(PORT, () => console.log(`Server is running at port ${PORT}`));