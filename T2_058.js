function hitung() {
    let jumlah = 100;
    let output = "";
    for (let i = 1; i <= jumlah; i++) {
        if (i % 15 === 0) {
            output += "MI2A, ";
        } else if (i % 5 === 0) {
            output += "2A, ";
        } else if (i % 3 === 0) {
            output += "MI, ";
        } else {
            output += i + ", ";
        }
    }
    document.getElementById("hasil").innerHTML = output;
}
