// ------------ EJERCICIO 1 ------------
console.log("----- EJERCICIO 1 -----");

var cantidadDeGatos = 10;
var emojis = ["😺", "😸", "😹"];

for (var i = 1; i <= cantidadDeGatos; i++) {
    var emoji = emojis[(i - 1) % 3];
    console.log("Gato #" + i + ": " + emoji);
}


// ------------ EJERCICIO 2 ------------
console.log("----- EJERCICIO 2 -----");

var cantidadDeGatos = 5;
var cantidadDePasos = 3;

var pasos = "🐾".repeat(cantidadDePasos);

for (var i = 1; i <= cantidadDeGatos; i++) {
    console.log("Gato #" + i + ": 🐈 " + pasos);
}


// ------------ EJERCICIO 3 ------------
console.log("----- EJERCICIO 3 -----");

var cantidadDeGatos = 10;
var cantidadDePasos = 4;

var pasos = "🐾".repeat(cantidadDePasos);

for (var i = 1; i <= cantidadDeGatos; i++) {
    var gato = (i % 2 === 1) ? "🐈" : "🐈‍⬛";
    console.log("Gato #" + i + ": " + gato + " " + pasos);
}



