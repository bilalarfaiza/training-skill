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

function tambahTugas(nama) {
    const tugas = bacaTugas();

    const id = tugas.length > 0
        ? Math.max(...tugas.map(item => item.id)) + 1
        : 1;

    tugas.push({
        id: id,
        nama: nama,
        selesai: false
    });

    simpanTugas(tugas);
    console.log("Tugas berhasil ditambahkan!");
}

function lihatTugas() {
    const tugas = bacaTugas();

    console.log("\n===== DAFTAR TUGAS =====");

    tugas.forEach(item => {
        console.log(
            `${item.id}. ${item.nama} - ${item.selesai ? "Selesai" : "Belum selesai"}`
        );
    });

    if (tugas.length === 0) {
        console.log("Belum ada tugas.");
    }
}

function tandaiSelesai(id) {
    const tugas = bacaTugas();
    const item = tugas.find(item => item.id === id);

    if (!item) {
        console.log("Tugas tidak ditemukan!");
        return;
    }

    item.selesai = true;
    simpanTugas(tugas);

    console.log("Tugas berhasil diselesaikan!");
}

function hapusTugas(id) {
    let tugas = bacaTugas();

    const jumlahAwal = tugas.length;
    tugas = tugas.filter(item => item.id !== id);

    if (tugas.length === jumlahAwal) {
        console.log("Tugas tidak ditemukan!");
        return;
    }

    simpanTugas(tugas);
    console.log("Tugas berhasil dihapus!");
}