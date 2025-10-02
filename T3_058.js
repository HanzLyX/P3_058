function hitungStatistik(arr) {
    let min = arr[0];
    let max = arr[0];
    let total = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] < min) min = arr[i];
        if (arr[i] > max) max = arr[i];
        total += arr[i];
    }

    let rata = total / arr.length;

    return {
        minimum: min,
        maksimum: max,
        rataRata: rata,
    };
}

function proses() {
    let input = document.getElementById("angka").value;

    if (!input.trim()) {
        alert("Masukkan angka dulu!");
        return;
    }

    let arr = input.split(",").map(Number);

    if (arr.some(isNaN)) {
        alert("Input harus berupa angka yang dipisahkan koma.");
        return;
    }

    const hasil = hitungStatistik(arr);

    document.getElementById("hasil").innerHTML = `
    Nilai Minimum: ${hasil.minimum}<br>
    Nilai Maksimum: ${hasil.maksimum}<br>
    Nilai Rata-rata: ${hasil.rataRata}
  `;
}
