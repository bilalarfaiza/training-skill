const readline = require('readline');
const fs = require('fs');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log("Aplikasi To-Do List");

const FILE = 'tugas.json';

function bacaTugas() {
    try {
        const data = fs.readFileSync(FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
}

function simpanTugas(tugas) {
    fs.writeFileSync(FILE, JSON.stringify(tugas, null, 2));
}