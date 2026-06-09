// var a = 1;
// var b = 7;
// var c = 4;

// var angka = a; 

// if (angka < b){
//     angka = b;
// }else if(angka < c){
//     angka = c;
// }

// console.log("angka terbesar adalah " + angka);

var jam_kerja = 101;
var golongan = "c";

var total_jam = 100;
var lembur = (jam_kerja - total_jam);
var gaji = 0;

if (jam_kerja >= total_jam){
    if(lembur > 0){
        gaji += 50000 * lembur;
    }
}

if(golongan == "a"){
        gaji += 3000000;
    }else if(golongan == "b"){
        gaji += 2000000; 
    }else if(golongan == "c"){
        gaji += 2500000;
    }else{
        gaji += 10000000;
    }
console.log("Total Gaji Anda : " + gaji);
