const estudiantesEvaluados = ["Ana", "Bruno", "Carla", "Diego", "Elena"];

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

function obtenerMateria(opcionMateria) {
    let materia = "";

    switch (opcionMateria) {
        case 1:
            materia = "Matemática";
            break;
        case 2:
            materia = "Programación";
            break;
        case 3:
            materia = "Historia";
            break;
        case 4:
            materia = "Inglés";
            break;
        default:
            materia = "Materia general";
            break;
    }

    return materia;
}

const calcularPromedio = (sumaTotal, cantidad) => sumaTotal / cantidad;

const evaluarCondicion = (promedio) => {
    if (promedio >= 7) {
        return "Promocionado";
    } else if (promedio >= 4) {
        return "Aprobado (rinde final)";
    } else {
        return "Desaprobado";
    }
};

const cargarNotas = (nombreEstudiante, materia, cantidadExamenes) => {
    let sumaNotas = 0;
    let cargaCancelada = false;

    for (let i = 1; i <= cantidadExamenes && !cargaCancelada; i++) {
        const nota = pedirNumeroValido(
            "Nota del examen #" + i + " de " + materia + " para " + nombreEstudiante + " (1 a 10):",
            1,
            10
        );

        if (nota === null) {
            cargaCancelada = true;
        } else {
            sumaNotas += nota;
        }
    }

    if (cargaCancelada) {
        return null;
    }

    return sumaNotas;
};

function listarEstudiantes(lista) {
    let detalle = "HISTORIAL DE ESTUDIANTES EVALUADOS:\n";

    if (lista.length === 0) {
        detalle = "No hay estudiantes registrados.";
    } else {
        for (const estudiante of lista) {
            detalle += "Estudiante: " + estudiante + "\n";
        }
        detalle += "Total registrados: " + lista.length;
    }

    console.log(detalle);
}

function mostrarBoletin(nombreEstudiante, materia, cantidadExamenes, promedioFinal, condicion, estadoRegistro) {
    alert(
        "BOLETÍN DE CALIFICACIONES\nEstudiante: " + nombreEstudiante +
        "\nMateria: " + materia +
        "\nExámenes evaluados: " + cantidadExamenes +
        "\nPromedio final: " + promedioFinal.toFixed(2) +
        "\nCondición: " + condicion
    );
    console.log(
        "Estudiante: " + nombreEstudiante + " | Materia: " + materia +
        " | Exámenes: " + cantidadExamenes + " | Promedio: " + promedioFinal.toFixed(2) +
        " | Condición: " + condicion + " | Registro: " + estadoRegistro
    );
}

function evaluarEstudiante() {
    const nombreIngresado = prompt("SIMULADOR DE CALIFICACIONES\nIngresá el nombre del estudiante:");

    if (nombreIngresado === null) {
        alert("Simulador cancelado.");
        return false;
    }

    const nombreEstudiante = nombreIngresado.trim();

    if (nombreEstudiante === "") {
        alert("Error: debés ingresar un nombre válido.");
        return true;
    }

    const opcionMateria = pedirNumeroValido(
        "Elegí la materia para " + nombreEstudiante + ":\n1 - Matemática\n2 - Programación\n3 - Historia\n4 - Inglés",
        1,
        4
    );

    if (opcionMateria === null) {
        alert("Carga cancelada.");
        return false;
    }

    const materia = obtenerMateria(opcionMateria);

    const cantidadExamenes = pedirNumeroValido(
        "¿Cuántos exámenes rindió " + nombreEstudiante + " en " + materia + "? (1 a 10):",
        1,
        10
    );

    if (cantidadExamenes === null) {
        alert("Carga cancelada.");
        return false;
    }

    const sumaNotas = cargarNotas(nombreEstudiante, materia, cantidadExamenes);

    if (sumaNotas === null) {
        alert("Carga de notas cancelada.");
        return false;
    }

    const promedio = calcularPromedio(sumaNotas, cantidadExamenes);
    const condicion = evaluarCondicion(promedio);

    let estadoRegistro = "Nuevo ingreso";
    if (estudiantesEvaluados.includes(nombreEstudiante)) {
        const indiceExistente = estudiantesEvaluados.indexOf(nombreEstudiante);
        estadoRegistro = "Ya figuraba en posición " + indiceExistente;
    }

    estudiantesEvaluados.unshift(nombreEstudiante);
    const estudianteEliminado = estudiantesEvaluados.pop();
    console.log("Se ha eliminado el elemento: " + estudianteEliminado);

    estudiantesEvaluados.splice(0, 1, nombreEstudiante + " - " + materia + " (" + condicion + ")");

    mostrarBoletin(nombreEstudiante, materia, cantidadExamenes, promedio, condicion, estadoRegistro);
    listarEstudiantes(estudiantesEvaluados);

    const opcionContinuar = pedirNumeroValido(
        "¿Querés evaluar a otro estudiante?\n1 - Sí\n2 - No",
        1,
        2
    );

    if (opcionContinuar === null || opcionContinuar === 2) {
        alert("Fin del simulador de calificaciones.");
        return false;
    }

    return true;
}

let seguirEvaluando = true;

do {
    seguirEvaluando = evaluarEstudiante();
} while (seguirEvaluando);