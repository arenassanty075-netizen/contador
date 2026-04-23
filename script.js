let contador = 0;
let numero = document.getElementById("numero");

function actualizar() {
    numero.textContent = contador;

    // cambio visual al llegar a 10
    if (contador === 10) {
        numero.classList.add("limite");
    } else {
        numero.classList.remove("limite");
    }
}

function sumar() {
    if (contador < 10) {
        contador++;
        actualizar();
    }
}

function restar() {
    if (contador > 0) {
        contador--;
        actualizar();
    }
}

function reset() {
    contador = 0;
    actualizar();
}