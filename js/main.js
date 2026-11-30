function pedirNumeroValido(mensaje, minimo, maximo) {
    let datoValido = false;
    let numero = 0;

    while (!datoValido) {
        const entrada = prompt(mensaje);

        if (entrada === null) {
            return null;
        }

        numero = Number(entrada.trim());

        if (entrada.trim() === "" || isNaN(numero)) {
            alert("Error: solo se permiten números. No ingreses letras ni campos vacíos.");
        } else if (numero % 1 !== 0 || numero < minimo || numero > maximo) {
            alert("Error: ingresá un número entero entre " + minimo + " y " + maximo + ".");
        } else {
            datoValido = true;
        }
    }

    return numero;
}

const calcularPromedio = (sumaTotal, cantidad) => sumaTotal / cantidad;

const evaluarCondicion = function (promedio) {
    if (promedio >= 7) {
        return "Promocionado";
    } else if (promedio >= 4) {
        return "Aprobado (rinde final)";
    } else {
        return "Desaprobado";
    }
};

function mostrarBoletin(nombreEstudiante, cantidadExamenes, promedioFinal, condicion) {
    alert(
        "BOLETÍN DE CALIFICACIONES\nEstudiante: " + nombreEstudiante +
        "\nExámenes evaluados: " + cantidadExamenes +
        "\nPromedio final: " + promedioFinal.toFixed(2) +
        "\nCondición: " + condicion
    );
    console.log(
        "Estudiante: " + nombreEstudiante + " | Exámenes: " + cantidadExamenes +
        " | Promedio: " + promedioFinal.toFixed(2) + " | Condición: " + condicion
    );
}

let seguirEvaluando = true;

do {
    const nombreIngresado = prompt("SIMULADOR DE CALIFICACIONES\nIngresá el nombre del estudiante:");

    if (nombreIngresado === null) {
        alert("Simulador cancelado.");
        console.log("Simulador cancelado por el usuario.");
        break;
    }

    const nombreEstudiante = nombreIngresado.trim();

    if (nombreEstudiante === "") {
        alert("Error: debés ingresar un nombre válido.");
        continue;
    }

    const cantidadExamenes = pedirNumeroValido(
        "¿Cuántos exámenes rindió " + nombreEstudiante + "? (1 a 10):",
        1,
        10
    );

    if (cantidadExamenes === null) {
        alert("Carga cancelada.");
        break;
    }

    let sumaNotas = 0;

    for (let i = 1; i <= cantidadExamenes; i++) {
        const nota = pedirNumeroValido(
            "Nota del examen #" + i + " para " + nombreEstudiante + " (1 a 10):",
            1,
            10
        );

        if (nota === null) {
            sumaNotas = -1;
            break;
        }

        sumaNotas += nota;
    }

    if (sumaNotas === -1) {
        alert("Carga de notas cancelada.");
        break;
    }

    const promedio = calcularPromedio(sumaNotas, cantidadExamenes);
    const condicion = evaluarCondicion(promedio);

    mostrarBoletin(nombreEstudiante, cantidadExamenes, promedio, condicion);

    const opcionContinuar = pedirNumeroValido(
        "¿Querés evaluar a otro estudiante?\n1 - Sí\n2 - No",
        1,
        2
    );

    if (opcionContinuar === null || opcionContinuar === 2) {
        seguirEvaluando = false;
        alert("Fin del simulador de calificaciones.");
        console.log("Simulador finalizado correctamente.");
    }
} while (seguirEvaluando);