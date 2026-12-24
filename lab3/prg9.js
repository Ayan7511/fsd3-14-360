import { createReadStream } from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const streamFile = (res, relativePath, contentType) => {
    const stream = createReadStream(path.join(__dirname, relativePath), { encoding: "utf-8" });
    stream.on("open", () => {
        res.writeHead(200, { "content-type": contentType });
        stream.pipe(res);
    });
    stream.on("error", (error) => {
        if (res.headersSent) {
            res.destroy(error);
            return;
        }
        res.writeHead(error.code === "ENOENT" ? 404 : 500, { "content-type": "text/plain" });
        res.end(error.code === "ENOENT" ? "File not found" : "Internal server error");
    });
};

const server = http.createServer((req, res) => {
    if (req.url === "/") {
        streamFile(res, "pages/airtag.html", "text/html; charset=utf-8");
    } else if (req.url === "/mobile") {
        streamFile(res, "data/products.json", "application/json; charset=utf-8");
    } else if (req.url === "/manual") {
        streamFile(res, "data/chatgpt.txt", "text/plain; charset=utf-8");
    } else {
        res.writeHead(404, { "content-type": "text/plain" });
        res.end("Not Found");
    }
});

const PORT = Number(process.env.PORT) || 3000;
server.listen(PORT, () => console.log(`prg9 is running at ${PORT}....`));
