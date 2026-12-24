import fs from 'fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const writeData = async () => {
    try {
        console.log('about to write....');
        await fs.writeFile(path.join(__dirname, 'stud.txt'), 'Name:Raman Singh');
        console.log('filewritten');
    } catch (error) {
        console.log(error);
    }
};
const f1 = () => {
    console.log('f1');
};
const f2 = () => {
    console.log('f2');
};
const f3 = () => {
    console.log('f3');
};

const main = () => {
    console.log('main');
    setTimeout(f1, 0);
    let ticks = 0;
    const intervalId = setInterval(() => {
        ticks += 1;
        f2();
        if (ticks >= 2) {
            clearInterval(intervalId);
        }
    }, 500);
    setImmediate(f2);
    process.nextTick(f3);
    writeData();
    console.log('end');
};
main();

//Promise - Payment ka tab tak wait kro jab tak aaye na.
//async/await
