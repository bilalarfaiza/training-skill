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