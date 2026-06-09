
function prosesTransaksi() {
    let hargaKopi =
        parseInt(document.getElementById("hargaKopi").value);

    let uangSaya =
        parseInt(document.getElementById("uangSaya").value);

    let jumlahPesanan =
        parseInt(document.getElementById("jumlahPesanan").value);

    let totalBayar =
        hargaKopi * jumlahPesanan;

    let kembalian =
        uangSaya - totalBayar;

    let cukupUang =
        uangSaya >= totalBayar;

    let pesanSatu =
        jumlahPesanan === 1;

    let bolehBeli =
        cukupUang && (pesanSatu || false);

    document.getElementById("totalBayar").innerHTML =
        "Total Bayar: Rp " + totalBayar.toLocaleString();

    document.getElementById("kembalian").innerHTML =
        "Kembalian: Rp " + kembalian.toLocaleString();

    document.getElementById("statusUang").innerHTML =
        "Status Uang: " + (cukupUang ? "Cukup" : "Kurang");

    document.getElementById("statusPromo").innerHTML =
        "Status Promo: " + (bolehBeli ? "Bisa Beli" : "Tidak Bisa Beli");
}

function jalankanPenugasan() {

  let skor = parseInt(document.getElementById("skorAwal").value);
  let bonus = parseInt(document.getElementById("bonus").value);
  let penalti = parseInt(document.getElementById("penalti").value);
  let pengali = parseInt(document.getElementById("pengali").value);
  let pembagi = parseInt(document.getElementById("pembagi").value);

  // Validasi
  if (
    isNaN(skor) ||
    isNaN(bonus) ||
    isNaN(penalti) ||
    isNaN(pengali) ||
    isNaN(pembagi)
  ) {
    document.getElementById("outputPenugasan").textContent =
      "Semua input harus diisi!";
    return;
  }

  // Operator Penugasan
  skor += bonus;
  skor -= penalti;
  skor *= pengali;
  skor /= pembagi;

  document.getElementById("outputPenugasan").textContent =
    "Skor akhir game adalah: " + skor;
}
let btn_tinggi = document.querySelector(".btn-tinggi");
btn_tinggi.addEventListener("click", () => {
    let tinggi_badan = Number(document.querySelector(".tinggi").value);
    const tinggi_minimal = 150;
    let keputusan = "";
    if (tinggi_badan > tinggi_minimal) {
        keputusan = "Kamu Lolos";
    } 
    else if (tinggi_badan < tinggi_minimal) {
        keputusan = "Kamu kurang tinggi!";
    } 
    else {
        keputusan = "Kamu pas banget tinggi nya";
    }
    document.querySelector(".keputusan").innerHTML =
        "<b>Keputusan :</b> " + keputusan;
});

let btn_logika = document.querySelector(".Wahana");
let checkbox = document.querySelector(".orang-tua");
btn_logika.addEventListener("click", () => {
    let tinggi = Number(document.querySelector(".badan").value);
    let umur = Number(document.querySelector(".umur").value);
    let orang_tua = checkbox.checked;
    let result = "";
    if ((tinggi > 120 && umur > 12) || orang_tua) {
        result = "Kamu Boleh Naik";
    } else {
        result = "Kamu Tidak Boleh Naik";
    }
    document.querySelector(".bianglala").innerHTML =
        "<b>Keputusan :</b> " + result;
});