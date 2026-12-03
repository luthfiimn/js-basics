// 1. Cek apakah sebuah bilangan bulat ganjil atau genap.
function cekGanjilGenap(angka) {
  if (!Number.isSafeInteger(angka)) {
    throw new RangeError("Masukkan bilangan bulat dalam rentang aman JavaScript.");
  }

  return angka % 2 === 0 ? "genap" : "ganjil";
}

// 2. Cek apakah sebuah bilangan adalah bilangan prima.
function apakahPrima(angka) {
  if (!Number.isSafeInteger(angka) || angka < 2) {
    return false;
  }

  // Jika ada pasangan faktor, salah satunya paling besar akar kuadrat angka.
  const batasPembagi = Math.sqrt(angka);
  for (let pembagi = 2; pembagi <= batasPembagi; pembagi++) {
    if (angka % pembagi === 0) {
      return false;
    }
  }

  return true;
}

function validasiBilanganCacah(n) {
  if (!Number.isSafeInteger(n) || n < 0) {
    throw new RangeError("N harus berupa bilangan bulat dari 0 hingga batas aman JavaScript.");
  }
}

// 3. Jumlahkan bilangan 1 sampai N dengan rumus deret aritmetika.
function jumlahSampaiN(n) {
  validasiBilanganCacah(n);

  const jumlah = (n * (n + 1)) / 2;
  if (!Number.isSafeInteger(jumlah)) {
    throw new RangeError("Jumlah melebihi batas bilangan bulat aman JavaScript.");
  }

  return jumlah;
}

// 4. Hitung N! dengan mengalikan bilangan dari 2 sampai N.
function faktorial(n) {
  validasiBilanganCacah(n);

  let hasil = 1;
  for (let faktor = 2; faktor <= n; faktor++) {
    hasil *= faktor;
    if (!Number.isSafeInteger(hasil)) {
      throw new RangeError("Faktorial melebihi batas bilangan bulat aman JavaScript.");
    }
  }

  return hasil;
}

// 5. Buat N suku Fibonacci dengan suku pertama dan kedua bernilai 1.
function deretFibonacci(n) {
  validasiBilanganCacah(n);

  const deret = [];
  let sebelumnya = 0;
  let sekarang = 1;

  for (let posisi = 1; posisi <= n; posisi++) {
    if (!Number.isSafeInteger(sekarang)) {
      throw new RangeError("Suku Fibonacci melebihi batas bilangan bulat aman JavaScript.");
    }
    deret.push(sekarang);

    const berikutnya = sebelumnya + sekarang;
    sebelumnya = sekarang;
    sekarang = berikutnya;
  }

  return deret;
}

console.log(`25 adalah bilangan ${cekGanjilGenap(25)}.`);
console.log(`2 adalah bilangan ${cekGanjilGenap(2)}.`);
console.log(`7 ${apakahPrima(7) ? "adalah" : "bukan"} bilangan prima.`);
console.log(`6 ${apakahPrima(6) ? "adalah" : "bukan"} bilangan prima.`);
console.log(`1 + 2 + 3 + 4 + 5 = ${jumlahSampaiN(5)}`);
console.log(`1 + 2 + 3 = ${jumlahSampaiN(3)}`);
console.log(`4! = 4 x 3 x 2 x 1 = ${faktorial(4)}`);
console.log(`6! = 6 x 5 x 4 x 3 x 2 x 1 = ${faktorial(6)}`);

const jumlahSuku = 15;
const fibonacci = deretFibonacci(jumlahSuku);
console.log(`${jumlahSuku} suku Fibonacci pertama: ${fibonacci.join(", ")}`);
console.log(`Suku ke-${jumlahSuku}: ${fibonacci[jumlahSuku - 1]}`);
