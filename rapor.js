const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function tanya(pertanyaan) {
    return new Promise(resolve => {
        rl.question(pertanyaan, resolve);
    });
}

async function main() {
    console.log('===== KALKULATOR NILAI RAPOR =====');

    const nama = await tanya('Nama siswa: ');
    const jumlahMapel = Number(
        await tanya('Jumlah mata pelajaran: ')
    );

    const daftarNilai = [];

    for (let i = 0; i < jumlahMapel; i++) {
        const mapel = await tanya('Nama mata pelajaran: ');
        daftarNilai.push({
            mapel: mapel,
            nilai: 0
        });
    }
}

main();

async function inputNilai(mapel) {
    while (true) {
        const input = await tanya(`Masukkan nilai ${mapel}: `);
        const nilai = Number(input);

        if (input.trim() === '' || !Number.isFinite(nilai)) {
            console.log('Input harus berupa angka!');
        } else if (nilai < 0 || nilai > 100) {
            console.log('Nilai harus 0-100!');
        } else {
            return nilai;
        }
    }
}

const nilaiArray = daftarNilai.map(item => item.nilai);

const total = nilaiArray.reduce(
    (jumlah, nilai) => jumlah + nilai, 0
);

const rataRata = total / nilaiArray.length;

const tertinggi = Math.max(...nilaiArray);
const terendah = Math.min(...nilaiArray);

console.log('Rata-rata:', rataRata.toFixed(2));
console.log('Nilai tertinggi:', tertinggi);
console.log('Nilai terendah:', terendah);

function tentukanPredikat(nilai) {
    if (nilai >= 90) return 'A';
    if (nilai >= 80) return 'B';
    if (nilai >= 70) return 'C';
    return 'D';
}

const nilai = await inputNilai(mapel);

daftarNilai.push({
    mapel: mapel,
    nilai: nilai
});