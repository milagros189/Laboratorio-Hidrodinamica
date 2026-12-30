
/* ==========================================
   LABORATORIO DE HIDRODINAMICA AGROINDUSTRIAL
   MODULO 1: ECUACION DE CONTINUIDAD
========================================== */

// Funcion para calcular el area de una tuberia
function calcularArea(diametro) {

    const radio = diametro / 2;

    const area = Math.PI * radio * radio;

    return area;
}


// Funcion para calcular la velocidad del fluido
function calcularVelocidad(caudal, diametro) {

    const area = calcularArea(diametro);

    const velocidad = caudal / area;

    return velocidad;
}


// Funcion para aplicar la ecuacion de continuidad
function calcularContinuidad(caudal, diametro1, diametro2) {

    const area1 = calcularArea(diametro1);

    const area2 = calcularArea(diametro2);

    const velocidad1 = caudal / area1;

    const velocidad2 = caudal / area2;

    return {
        area1,
        area2,
        velocidad1,
        velocidad2
    };
}


// PRUEBA DEL CALCULO

const resultado = calcularContinuidad(
    0.002,
    0.10,
    0.05
);

console.log("RESULTADOS DE CONTINUIDAD");

console.log("Area inicial:", resultado.area1, "m2");

console.log("Area final:", resultado.area2, "m2");

console.log("Velocidad inicial:", resultado.velocidad1, "m/s");

console.log("Velocidad final:", resultado.velocidad2, "m/s");


/* ==========================================
   MODULO 2: ECUACION DE BERNOULLI
========================================== */

function calcularBernoulli(
    presion1,
    velocidad1,
    altura1,
    velocidad2,
    altura2,
    densidad
) {

    const gravedad = 9.81;

    const presion2 =
        presion1 +
        (densidad * velocidad1 ** 2) / 2 +
        densidad * gravedad * altura1 -
        (densidad * velocidad2 ** 2) / 2 -
        densidad * gravedad * altura2;

    return presion2;
}


// PRUEBA DEL CALCULO

const presionFinal = calcularBernoulli(
    200000,
    0.5,
    2,
    1.2,
    2,
    1000
);

console.log("RESULTADOS DE BERNOULLI");

console.log("Presion inicial: 200000 Pa");

console.log("Presion final:", presionFinal, "Pa");


/* ==========================================
   MODULO 3: SIMULACION INTERACTIVA
========================================== */

function ejecutarSimulacion() {

    const caudal = Number(document.getElementById("caudal").value);
    const diametro1 = Number(document.getElementById("diametro1").value);
    const diametro2 = Number(document.getElementById("diametro2").value);

    // Comprobar que los datos sean válidos
    if (
        !Number.isFinite(caudal) ||
        !Number.isFinite(diametro1) ||
        !Number.isFinite(diametro2) ||
        caudal <= 0 ||
        diametro1 <= 0 ||
        diametro2 <= 0
    ) {
        document.getElementById("resultados").innerHTML =
            "Por favor, introduce valores mayores que cero.";
        return;
    }
    // ACTUALIZAR EL MEDIDOR DE CAUDAL
document.getElementById("valorCaudal").textContent =
    caudal.toFixed(4) + " m³/s";
    // CONTROLAR LA VELOCIDAD DEL JUGO SEGÚN EL CAUDAL

    const duracion = Math.max(
        0.8,
        Math.min(12, 4 * (0.002 / caudal))
    );

    const movimiento1 = document.getElementById("movimiento1");
    const movimiento2 = document.getElementById("movimiento2");
    const movimiento3 = document.getElementById("movimiento3");

    movimiento1.setAttribute("dur", duracion + "s");
    movimiento2.setAttribute("dur", duracion + "s");
    movimiento3.setAttribute("dur", duracion + "s");
    // Aplicar la ecuación de continuidad
    const resultado = calcularContinuidad(
        caudal,
        diametro1,
        diametro2
    );
// CALCULAR EL EFECTO VENTURI

const densidadVenturi = 1000;

// Identificar la tubería ancha y la estrecha
const velocidadAncha = diametro1 >= diametro2
    ? resultado.velocidad1
    : resultado.velocidad2;

const velocidadEstrecha = diametro1 < diametro2
    ? resultado.velocidad1
    : resultado.velocidad2;

// Diferencia de presión según Bernoulli
const diferenciaPresion =
    0.5 * densidadVenturi *
    (velocidadEstrecha ** 2 - velocidadAncha ** 2);

// Mostrar resultados del experimento
document.getElementById("velocidadVenturi1").textContent =
    velocidadAncha.toFixed(3) + " m/s";

document.getElementById("velocidadVenturi2").textContent =
    velocidadEstrecha.toFixed(3) + " m/s";

document.getElementById("diferenciaPresionVenturi").textContent =
    diferenciaPresion.toFixed(2) + " Pa";
    // Mostrar los resultados
    document.getElementById("resultados").innerHTML = `
        <h4>Resultados de la simulación</h4>

        <p><strong>Caudal:</strong>
        ${caudal.toFixed(4)} m³/s</p>

        <p><strong>Área inicial:</strong>
        ${resultado.area1.toFixed(5)} m²</p>

        <p><strong>Área final:</strong>
        ${resultado.area2.toFixed(5)} m²</p>

        <p><strong>Velocidad inicial:</strong>
        ${resultado.velocidad1.toFixed(3)} m/s</p>

        <p><strong>Velocidad final:</strong>
        ${resultado.velocidad2.toFixed(3)} m/s</p>
    `;
}
// CONTROL PARA ENCENDER Y APAGAR LA BOMBA

let bombaEncendida = true;

function alternarBomba() {

    const planta = document.getElementById("plantaSVG");
    const boton = document.getElementById("botonBomba");

    if (bombaEncendida) {

        planta.pauseAnimations();
        document.querySelectorAll(".linea-flujo").forEach(linea => {
    linea.style.animationPlayState = "paused";
});
        bombaEncendida = false;
        boton.textContent = "ENCENDER BOMBA";

    } else {

        planta.unpauseAnimations();
        document.querySelectorAll(".linea-flujo").forEach(linea => {
    linea.style.animationPlayState = "running";
});
        bombaEncendida = true;
        boton.textContent = "APAGAR BOMBA";

    }
}

// CONTROL DE VELOCIDAD DEL FLUJO

const controlVelocidad = document.getElementById("velocidadFlujo");
const textoVelocidad = document.getElementById("valorVelocidad");

function cambiarVelocidad() {

    const velocidad = Number(controlVelocidad.value);

    // Convertir el valor de la barra en duración de la animación
    const duracion = 11 - velocidad;

    // Actualizar todos los círculos animados
    const animaciones = document.querySelectorAll(
        "#plantaSVG animateMotion"
    );

    animaciones.forEach(function(animacion) {
        animacion.setAttribute("dur", duracion + "s");
    });

    // Mostrar el valor seleccionado
    textoVelocidad.textContent = velocidad;
    // CALCULAR LA PRESIÓN DINÁMICA
const densidad = 1000;
const presion = 0.5 * densidad * velocidad * velocidad;

// MOSTRAR LA PRESIÓN
document.getElementById("valorPresion").textContent =
    presion.toFixed(2) + " Pa";
}

// Detectar cuando se mueve la barra
controlVelocidad.addEventListener("input", cambiarVelocidad);

// Aplicar la velocidad inicial
cambiarVelocidad();

// ======================================
// EXPERIMENTO: ECUACION DE BERNOULLI
// ======================================

function ejecutarExperimentoBernoulli() {

    // Leer los valores introducidos
    const p1 = Number(document.getElementById("presionInicial").value);
    const v1 = Number(document.getElementById("velocidadInicial").value);
    const z1 = Number(document.getElementById("alturaInicial").value);
    const v2 = Number(document.getElementById("velocidadFinal").value);
    const z2 = Number(document.getElementById("alturaFinal").value);
    const densidad = Number(document.getElementById("densidadBernoulli").value);

    // Validar los datos
    if (
        !Number.isFinite(p1) ||
        !Number.isFinite(v1) ||
        !Number.isFinite(z1) ||
        !Number.isFinite(v2) ||
        !Number.isFinite(z2) ||
        !Number.isFinite(densidad) ||
        p1 < 0 || v1 < 0 || v2 < 0 || densidad <= 0
    ) {
        document.getElementById("explicacionBernoulli").textContent =
            "Por favor, introduce valores válidos.";
        return;
    }

    // Gravedad
    const g = 9.81;

    // 
const p2 = p1 +
    (0.5 * densidad * (v1 ** 2 - v2 ** 2)) +
    (densidad * g * (z1 - z2));


    // Mostrar el resultado
    document.getElementById("presionFinalBernoulli").textContent =
        p2.toFixed(2) + " Pa";

    document.getElementById("explicacionBernoulli").textContent =
        "La presión final calculada corresponde a un flujo ideal sin pérdidas de energía.";
}

// ======================================
// MODULO: CALCULO DEL NUMERO DE REYNOLDS
// ======================================

function calcularReynolds() {

    const velocidad = Number(
        document.getElementById("velocidadReynolds").value
    );

    const diametro = Number(
        document.getElementById("diametroReynolds").value
    );

    const densidad = Number(
        document.getElementById("densidadReynolds").value
    );

    const viscosidad = Number(
        document.getElementById("viscosidadReynolds").value
    );

    // Validar los datos
    if (
        !Number.isFinite(velocidad) ||
        !Number.isFinite(diametro) ||
        !Number.isFinite(densidad) ||
        !Number.isFinite(viscosidad) ||
        velocidad <= 0 ||
        diametro <= 0 ||
        densidad <= 0 ||
        viscosidad <= 0
    ) {
        alert("Por favor, introduce valores mayores que cero.");
        return;
    }

    // Calcular el numero de Reynolds
    const reynolds = (densidad * velocidad * diametro) / viscosidad;

    // Identificar el tipo de flujo
    let tipo;

    if (reynolds < 2300) {
        tipo = "LAMINAR";
    } else if (reynolds <= 4000) {
        tipo = "TRANSITORIO";
    } else {
        tipo = "TURBULENTO";
    }

    // Mostrar resultados
    document.getElementById("valorReynolds").textContent =
        reynolds.toFixed(2);

    document.getElementById("tipoFlujo").textContent = tipo;
}
// EXPERIMENTO INTERACTIVO: ECUACIÓN DE CONTINUIDAD

function actualizarContinuidad() {

    const caudal = Number(
        document.getElementById("caudalContinuidad").value
    );

    const diametro1 = Number(
        document.getElementById("diametro1Continuidad").value
    );

    const diametro2 = Number(
        document.getElementById("diametro2Continuidad").value
    );

    // Validar los datos ingresados
    if (
        !Number.isFinite(caudal) ||
        !Number.isFinite(diametro1) ||
        !Number.isFinite(diametro2) ||
        caudal <= 0 ||
        diametro1 <= 0 ||
        diametro2 <= 0
    ) {
        document.getElementById("explicacionContinuidad").textContent =
            "Por favor, introduce valores mayores que cero.";
        return;
    }

    // Aplicar la ecuación de continuidad
    const resultado = calcularContinuidad(
        caudal,
        diametro1,
        diametro2
    );

    // Mostrar las áreas
    document.getElementById("area1Continuidad").textContent =
        resultado.area1.toFixed(4) + " m²";

    document.getElementById("area2Continuidad").textContent =
        resultado.area2.toFixed(4) + " m²";

    // Mostrar las velocidades
    document.getElementById("velocidad1Continuidad").textContent =
        resultado.velocidad1.toFixed(3) + " m/s";

    document.getElementById("velocidad2Continuidad").textContent =
        resultado.velocidad2.toFixed(3) + " m/s";

    if (resultado.velocidad2 > resultado.velocidad1) {
    document.getElementById("explicacionContinuidad").textContent =
        "La tubería estrecha tiene mayor velocidad porque su área es menor.";
} else if (resultado.velocidad2 < resultado.velocidad1) {
    document.getElementById("explicacionContinuidad").textContent =
        "La tubería estrecha tiene menor velocidad porque su área es mayor.";
} else {
    document.getElementById("explicacionContinuidad").textContent =
        "Las velocidades son iguales porque las áreas de las tuberías son iguales.";
}
}