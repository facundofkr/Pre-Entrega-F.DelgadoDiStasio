function pedirNumeroValido(mensaje, minimo, maximo) {
    let numeroValido = null;

    while (numeroValido === null) {
        const entrada = prompt(mensaje);

        if (entrada === null) {
            return null;
        }

        const entradaLimpia = entrada.trim();

        if (entradaLimpia === "") {
            alert("Error: no ingresaste ningún dato. Solo se permiten números.");
            console.log("Entrada rechazada: campo vacío.");
            continue;
        }

        const numero = Number(entradaLimpia);

        if (isNaN(numero)) {
            alert("Error: solo se permiten números. No ingreses letras ni símbolos.");
            console.log("Entrada rechazada (no es un número): " + entrada);
            continue;
        }

        if (numero % 1 !== 0 || numero < minimo || numero > maximo) {
            alert("Error: ingresá un número entero entre " + minimo + " y " + maximo + ".");
            console.log("Número fuera de rango o inválido: " + numero);
            continue;
        }

        numeroValido = numero;
    }

    return numeroValido;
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
    const mensajeFinal =
        "BOLETÍN DE CALIFICACIONES\n" +
        "Estudiante: " + nombreEstudiante + "\n" +
        "Exámenes evaluados: " + cantidadExamenes + "\n" +
        "Promedio final: " + promedioFinal.toFixed(2) + "\n" +
        "Condición: " + condicion;

    alert(mensajeFinal);
    console.log(mensajeFinal);
}

let seguirEvaluando = true;

do {
    const nombreIngresado = prompt("SIMULADOR DE CALIFICACIONES\nIngresá el nombre del estudiante:");

    if (nombreIngresado === null) {
        alert("Simulador cancelado.");
        console.log("Sesión finalizada por el usuario.");
        break;
    }

    const nombreEstudiante = nombreIngresado.trim();

    if (nombreEstudiante === "") {
        alert("Error: debés ingresar un nombre válido.");
        console.log("Nombre rechazado: campo vacío.");
        continue;
    }

    const cantidadExamenes = pedirNumeroValido(
        "¿Cuántos exámenes rindió " + nombreEstudiante + "? (Ingresá un número del 1 al 10):",
        1,
        10
    );

    if (cantidadExamenes === null) {
        alert("Carga cancelada.");
        console.log("Carga cancelada al pedir cantidad de exámenes.");
        break;
    }

    let sumaNotas = 0;
    let cargaCancelada = false;

    for (let i = 1; i <= cantidadExamenes; i++) {
        const nota = pedirNumeroValido(
            "Ingresá la nota del examen #" + i + " para " + nombreEstudiante + " (del 1 al 10):",
            1,
            10
        );

        if (nota === null) {
            cargaCancelada = true;
            break;
        }

        sumaNotas += nota;
        console.log(nombreEstudiante + " - Examen #" + i + ": " + nota);
    }

    if (cargaCancelada) {
        alert("Carga de notas cancelada.");
        console.log("Carga de notas interrumpida por el usuario.");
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