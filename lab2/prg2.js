import { rm } from "fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const targetDir = path.join(__dirname, "docs");

try {
    await rm(targetDir, { recursive: true, force: true });
    console.log(`Cleaned up ${targetDir}`);
} catch (error) {
    console.error(`Failed to remove ${targetDir}:`, error.message);
}
