// Nama Soal :  Terdapat berupa inputan bilangan bulat, kemudian dicek apakah bilangan tersebut adalah berupa kelipatan dari 
// 7, jikalau bukan kelipatan 7 tampilkan “Anda belum beruntung”

// Input bilangan bulat 
let angka = 15;

// Cek apakah angka kelipatan 7
if (angka % 7 === 0) {
    console.log(angka + " adalah kelipatan 7");
} else {
    console.log("Anda belum beruntung");
}