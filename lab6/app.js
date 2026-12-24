import express from "express";
import { products } from "./data.js";

const app = express();
const PORT = Number(process.env.PORT) || 3333;

app.get("/", (req, res) => {
    res.send("<h1>Hello from express</h1>");
});

app.get("/api/products", (req, res) => {
    const filterProducts = products.map(({ description, rating, ...rest }) => rest);
    res.json({ count: filterProducts.length, data: filterProducts });
});

app.get("/api/products/:id", (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ msg: `invalid product id: ${req.params.id}` });
    }

    const product = products.find((item) => item.id === id);
    if (!product) {
        return res.status(404).json({ msg: `product not found with id: ${id}` });
    }
    return res.status(200).json(product);
});

app.use((req, res) => {
    res.status(404).json({ msg: "Route not found" });
});

app.listen(PORT, () => {
    console.log(`Server running at ${PORT}`);
});
