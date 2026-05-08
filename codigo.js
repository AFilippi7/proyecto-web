/*
var nombre = "Jorge";
var n1 = prompt("Ingrese un numero: ");
var n2 = prompt("Ingrese otro numero: ");
var resultado = parseInt(n1) + parseInt(n2);
var op = prompt("Ingrese una operacion a realizar: suma, resta, multiplicacion o division");


if (op === "suma") {
    resultado = parseInt(n1) + parseInt(n2);
} else if (op === "resta") {
    resultado = parseInt(n1) - parseInt(n2);
} else if (op === "multiplicacion") {
    resultado = parseInt(n1) * parseInt(n2);
} else if (op === "division") {
    resultado = parseInt(n1) / parseInt(n2);
}

alert("El resultado de la operacion" + op + " es: " + resultado);



/*

if (n1 > n2) {
    alert("El numero mayor es: " + n1);
} else {
    alert("El numero mayor es: " + n2);
}
alert("Hola, " + nombre + ", bienvenido al curso desde codigo.js, el resultado de la " + op + " de sus numeros es: " + resultado);

console.log("Hola, " + nombre + ", bienvenido al curso desde codigo.js");

*/

function calcular() {
    var n1 = parseFloat(document.getElementById("numero1").value);
    var n2 = parseFloat(document.getElementById("numero2").value);
    var opInput = document.querySelector('input[name="op"]:checked');

    if (!opInput) {
        document.getElementById("resultado").innerHTML = "Por favor selecciona una operación.";
        return;
    }

    var op = opInput.value;
    var resultado;

    if (op === "suma") {
        resultado = n1 + n2;
    } else if (op === "resta") {
        resultado = n1 - n2;
    } else if (op === "multiplicacion") {
        resultado = n1 * n2;
    } else if (op === "division") {
        resultado = n1 / n2;
    }

    document.getElementById("resultado").innerHTML = "El resultado de la operación " + op + " es: " + resultado;
}
function validarSesion() {
    var usu = document.getElementById("usuario").value;
    var pass = document.getElementById("password").value;

    if (usu == "agustin" && pass == "1234") {
        window.location.href = "sesion.html";
    } else {
        alert("Usuario o contraseña incorrectos.");
    }
}