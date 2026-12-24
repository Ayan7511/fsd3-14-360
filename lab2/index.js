import { writeFile, readFile, appendFile } from "fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const resolveFile = (fname) => (path.isAbsolute(fname) ? fname : path.join(__dirname, fname));

export const addContent = async (fname, content) => {
    try {
        const target = resolveFile(fname);
        await writeFile(target, content, "utf-8");
        console.log(`${content} written in ${fname}`);
    } catch (error) {
        console.error(`Failed to write ${fname}:`, error.message);
    }
};

export const readContent = async (fname) => {
    try {
        return await readFile(resolveFile(fname), "utf-8");
    } catch (error) {
        console.error(`Failed to read ${fname}:`, error.message);
        return "";
    }
};

export const appendData = async (fname, content) => {
    try {
        await appendFile(resolveFile(fname), `\n${content}`, "utf-8");
        console.log("data appended");
    } catch (error) {
        console.error(`Failed to append to ${fname}:`, error.message);
    }
};

const isDirectRun = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirectRun) {
    console.log("Current Content\n", await readContent("notes.txt"));
}
