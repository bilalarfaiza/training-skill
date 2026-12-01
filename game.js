const readline = require('readline');
const fs = require('fs');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function tanya(pertanyaan) {
    return new Promise(resolve => {
        rl.question(pertanyaan, resolve);
    });
}

// Membaca daftar kata
const data = fs.readFileSync('kata.txt', 'utf8');

const daftarKata = data
    .split('\n')
    .map(kata => kata.trim().toLowerCase())
    .filter(kata => kata !== '');

// Memilih kata secara acak
function pilihKata() {
    const index = Math.floor(Math.random() * daftarKata.length);
    return daftarKata[index];
}