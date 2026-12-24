import http from "node:http";
import { createReadStream } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const filePath = path.join(__dirname, "big.txt");

const server = http.createServer((req, res) => {
    const stream = createReadStream(filePath, { encoding: "utf-8" });

    stream.on("open", () => {
        res.writeHead(200, { "content-type": "text/plain; charset=utf-8" });
        stream.pipe(res);
    });

    stream.on("error", (error) => {
        if (res.headersSent) {
            res.destroy(error);
            return;
        }
        const status = error.code === "ENOENT" ? 404 : 500;
        const message =
            error.code === "ENOENT"
                ? "big.txt not found. Run `node lab3/prg6.js` first."
                : "Failed to stream big.txt.";
        res.writeHead(status, { "content-type": "text/plain; charset=utf-8" });
        res.end(message);
    });
});

const PORT = Number(process.env.PORT) || 3000;
server.listen(PORT, () => console.log(`Streaming server running at port ${PORT}...`));
