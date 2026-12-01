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

// Menampilkan kata yang sudah ditebak
function tampilkanKata(kata, tebakan) {
    return kata
        .split('')
        .map(huruf => tebakan.includes(huruf) ? huruf : '_')
        .join(' ');
}

// Memulai permainan
async function main() {
    let skor = 0;
    let nyawa = 6;
    let kata = pilihKata();
    let tebakan = [];

    console.log('===== GAME HANGMAN =====');
    console.log('Tebak kata yang tersembunyi!');
    console.log('Kamu memiliki 6 nyawa.');

    while (nyawa > 0) {
        console.log('\nKata:', tampilkanKata(kata, tebakan));
        console.log('Nyawa:', nyawa);
        console.log('Skor:', skor);

        const input = await tanya('Masukkan huruf: ');
        const huruf = input.trim().toLowerCase();

        if (!/^[a-z]$/.test(huruf)) {
            console.log('Masukkan satu huruf saja!');
            continue;
        }

        if (tebakan.includes(huruf)) {
            console.log('Huruf sudah pernah ditebak!');
            continue;
        }

        tebakan.push(huruf);

        if (kata.includes(huruf)) {
            console.log('Benar!');
            skor += 10;
        } else {
            console.log('Salah!');
            nyawa--;
        }

              const selesai = kata
            .split('')
            .every(huruf => tebakan.includes(huruf));

        if (selesai) {
            console.log('Selamat! Kata berhasil ditebak:', kata);
            skor += 50;

            const lanjut = await tanya('Main lagi? (y/n): ');

            if (lanjut.trim().toLowerCase() === 'y') {
                kata = pilihKata();
                tebakan = [];
                nyawa = 6;
                continue;
            }

            break;
        }
    } // Penutup while

    if (nyawa === 0) {
        console.log('Game Over!');
        console.log('Kata yang benar:', kata);
    }

    console.log('\n===== HASIL AKHIR =====');
    console.log('Skor akhir:', skor);

    rl.close();
} // Penutup main

main();