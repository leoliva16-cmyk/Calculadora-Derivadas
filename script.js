let historial = [];

function derivar() {

    let funcion = document.getElementById("funcion").value.trim();

    funcion = funcion.replace(/ln\(/g, "log(");

    if (funcion === "") {

        document.getElementById("resultado").innerHTML =
        "Ingrese una función válida.";

        return;
    }

    try {

        let derivada = math.derivative(funcion, "x").toString();

        document.getElementById("resultado").innerHTML =
        "<strong>Función:</strong> " + funcion +
        "<br><br>" +
        "<strong>Derivada:</strong> " + derivada;

        let fechaHora = new Date().toLocaleString();

        historial.unshift(
            "<strong>" + fechaHora + "</strong><br>" +
            funcion +
            " → " +
            derivada
        );

        document.getElementById("historial").innerHTML =
        historial.join("<hr>");

    } catch (e) {

        document.getElementById("resultado").innerHTML =
        "Revise la sintaxis de la función.";

    }
}

function limpiar() {

    document.getElementById("funcion").value = "";

    document.getElementById("resultado").innerHTML =
    "Esperando función...";
}

window.onload = function () {

    const fecha = document.getElementById("fecha");

    if (fecha) {

        fecha.innerHTML =
        "Fecha: " + new Date().toLocaleDateString();

    }

};