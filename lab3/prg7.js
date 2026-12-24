import http from "node:http";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const filePath = path.join(__dirname, "big.txt");

const server = http.createServer(async (req, res) => {
    try {
        const text = await readFile(filePath, "utf-8");
        res.writeHead(200, { "content-type": "text/plain; charset=utf-8" });
        res.end(text);
    } catch (error) {
        const status = error.code === "ENOENT" ? 404 : 500;
        const message =
            error.code === "ENOENT"
                ? "big.txt not found. Run `node lab3/prg6.js` first."
                : "Failed to read big.txt.";
        res.writeHead(status, { "content-type": "text/plain; charset=utf-8" });
        res.end(message);
    }
});

const PORT = Number(process.env.PORT) || 3000;
server.listen(PORT, () => console.log(`Server is running at port ${PORT}...`));
