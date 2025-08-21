/* object adalah tiga data yang 
dapat menyimpan banyak nilai data dalam bentuk pasangan data.

key-value

key bertindak sebagai nama atau identitas dari data value adalah data 
dari key tersebut */ 

// tanda kutip adalah untuk membuat string
// kalau angka adalah integer
// ${} sting interpolition

 let siswa = {
    nama: "farabi",   //key = nama dan value =farabi 
    umur: 16,        //key = umur dan value = 16
    kelas: "X PPLG 3",
    years: 2008
 }
 delete siswa.kelas;
 
console.log(`nama siswa : ${siswa.nama}`);
console.log(`kelas siswa : ${siswa.kelas}`);
console.log(`umur siswa : ${siswa.umur}`);
console.log(`years siswa: ${siswa.years}`);

// delete siswa.nama;
// delete siswa.umur;
// delete siswa.years;
// console.log(siswa);


// let mobil = {
//     merek: "honda",
//     nama: "civic",
//     warna: "hitam",
//     cc: 1.498,
//     stok: "tersedia",
// }

// console.log(`merek mobil : ${mobil.merek}`);
// console.log(`nama mobil : ${mobil.nama}`);
// console.log(`warna mobil : ${mobil.warna}`);
// console.log(`cc mobil : ${mobil.cc}`);
// console.log(`stok mobil tersedia/tidak : ${mobil.stok}`);