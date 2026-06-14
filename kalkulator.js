window.onload = function () {

    alert("Selamat datang di halaman Kalkulator Nilai Semester!");

};

function hitungNilaiAkhir(tugas, uts, uas) {

    return (tugas * 0.30) +
           (uts * 0.30) +
           (uas * 0.40);

}

function tentukanGrade(nilai) {

    if (nilai >= 80) {
        return "A";
    }
    else if (nilai >= 70) {
        return "B";
    }
    else if (nilai >= 60) {
        return "C";
    }
    else if (nilai >= 50) {
        return "D";
    }
    else {
        return "E";
    }

}

function validasiInput(nilai, nama) {

    if (nilai === "") {
        return nama + " tidak boleh kosong";
    }

    if (isNaN(nilai)) {
        return nama + " harus berupa angka";
    }

    if (nilai < 0 || nilai > 100) {
        return nama + " harus berada pada rentang 0 - 100";
    }

    return null;

}

document
.getElementById("btnHitung")
.addEventListener("click", function () {

    let tugas = document.getElementById("tugas").value;
    let uts = document.getElementById("uts").value;
    let uas = document.getElementById("uas").value;

    console.log("Nilai Tugas :", tugas);
    console.log("Nilai UTS :", uts);
    console.log("Nilai UAS :", uas);

    let error =
        validasiInput(tugas, "Nilai Tugas") ||
        validasiInput(uts, "Nilai UTS") ||
        validasiInput(uas, "Nilai UAS");

    const errorBox =
        document.getElementById("errorBox");

    const hasilBox =
        document.getElementById("hasilBox");

    const gradeBox =
        document.getElementById("gradeBox");

    if (error) {

        errorBox.style.display = "block";
        errorBox.innerHTML = error;

        hasilBox.style.display = "none";

        return;
    }

    errorBox.style.display = "none";

    tugas = Number(tugas);
    uts = Number(uts);
    uas = Number(uas);

    const nilaiAkhir =
        hitungNilaiAkhir(
            tugas,
            uts,
            uas
        );

    const grade =
        tentukanGrade(nilaiAkhir);

    console.log("Nilai Akhir :", nilaiAkhir);
    console.log("Grade :", grade);

    document.getElementById("nilaiAkhir").innerHTML =
        "Nilai Akhir : " + nilaiAkhir.toFixed(2);

    gradeBox.className = "grade-" + grade;

    gradeBox.innerHTML =
        "Grade : " + grade;

    hasilBox.style.display = "block";

});