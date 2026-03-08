import * as fs from 'fs/promises';
import { exit } from 'process';
async function createFiles() {
    try {
        const content =  await fs.readFile('instructions.txt', 'utf-8');
        const numberFromFile = parseInt(content.trim());
        if(isNaN(numberFromFile)) {
            console.error('V souboru není platné číslo.');
            exit();
        }
        if(numberFromFile<1) {
            console.error('Číslo musí být kladné');
            exit();
        }
        const promises = [];
        for (let i = 0; i<numberFromFile; i++) {
            const fileName = `${i}.txt`;
            promises.push(fs.writeFile(fileName,`Soubor ${i}`));
        }
        await Promise.all(promises);
        console.log(`Bylo vytvořeno ${numberFromFile} souborů.`);
    } catch (error) {
        console.error('Došlo k chybě: ', error);
    }
}
createFiles();