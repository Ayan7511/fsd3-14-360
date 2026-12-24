import { createWriteStream } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const filePath = path.join(__dirname, "big.txt");
const TOTAL_LINES = Number(process.env.LINES) || 100000;

const stream = createWriteStream(filePath, { encoding: "utf-8" });

const writeLines = () => {
    let i = 1;
    const write = () => {
        let ok = true;
        while (i <= TOTAL_LINES && ok) {
            ok = stream.write(`Hello Buddy: ${i}\n`);
            i += 1;
        }
        if (i <= TOTAL_LINES) {
            stream.once("drain", write);
        } else {
            stream.end();
        }
    };
    write();
};

stream.on("finish", () => {
    console.log(`Finished writing ${TOTAL_LINES} lines to ${filePath}`);
});

stream.on("error", (error) => {
    console.error("Failed to write big.txt:", error.message);
    process.exitCode = 1;
});

writeLines();
