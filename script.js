// P3
let daftarTugas = [];

function tambahTugas() {
    const input = document.getElementById("inputTugas");
    const tugas = input.value.trim();

    if (tugas) {
        daftarTugas.push(tugas);
        console.log(`Tugas "${tugas}" berhasil ditambahkan`);
        input.value = "";
        alert(`Tugas "${tugas}" berhasil ditambahkan`);
    } else {
        alert("Masukkan tugas yang valid");
    }
}

function tampilTugas() {
    const list = document.getElementById("listTugas");
    list.innerHTML = "";

    if (daftarTugas.length === 0) {
        list.innerHTML = "<li>Tidak ada tugas<li/>";
    } else {
        daftarTugas.forEach((tugas, index) => {
            const li = document.createElement("li");
            li.textContent = tugas;
            const btnHapus = document.createElement("button");
            btnHapus.textContent = "Hapus";
            btnHapus.style.marginLeft = "10px";
            btnHapus.onclick = () => hapusTugas(index + 1);
            li.appendChild(btnHapus);
            list.appendChild(li);
        });
    }
    list.style.display = "block";
}

function hapusTugas(index) {
    if (index > 0 && index <= daftarTugas.length) {
        const tugasTerhapus = daftarTugas.splice(index - 1, 1);
        console.log(`Tugas "${tugasTerhapus}" berhasil dihapus.`);
        alert(`Tugas "${tugasTerhapus}" berhasil dihapus.`);
        tampilTugas();
    } else {
        alert("Index tugas tidak valid");
    }
}

// P4
const hitungRataRata = (arr) => {
    const total = arr.reduce((acc, val) => acc + val, 0);
    return total / arr.length;
};

const hitungLebihBesar = (arr) => {
    const rataRata = hitungRataRata(arr);
    const angkaDiatasRata = arr.filter((val) => val > rataRata);
    return angkaDiatasRata.length;
};

function hitung() {
    const input = document.getElementById("input").value;
    const array = input.split(",").map((num) => parseFloat(num.trim()));

    const rataRata = hitungRataRata(array);
    const jumlahLebihBesar = hitungLebihBesar(array);

    document.getElementById("result").innerHTML = `
<p>Array Angka : [${array.join(", ")}]</p>
<p>Rata-Rata : ${rataRata.toFixed(2)}</p>
<p>Jumlah Angka di Atas Rata-Rata : ${jumlahLebihBesar}</p>
`;
}
