const preguntas = [
    "¿Quién fue llamado por la voluntad de Dios a ser apóstol de Cristo Jesús?",
    "¿Por quién fue llamado Pablo para ser apóstol de Cristo Jesús?",
    "¿Para qué fue llamado Pablo por la voluntad de Dios?",
    "De acuerdo con 1 Corintios 1:1, ¿con quién estaba Pablo al escribir la carta a la iglesia en Corinto?"
];

const opciones = [
    ["Cefas", "Sostenes", "Pablo"],
    ["Por Sostenes", "Por la voluntad de Cristo Jesús", "Por la voluntad de Dios"],
    ["A ser apóstol de Cristo Jesús", "Para darles leche a los corintios", "Para dar gracias a Dios"],
    ["Con Cefas", "Con Sostenes", "Con Apolos"]
];

const correctas = [2, 2, 0, 1];

let VIDAS_INICIALES = 3;
let PUNTOS_POR_PREGUNTA = 20;
let vidas = VIDAS_INICIALES;
let puntos = 0;
let indices = [];
let indiceActual = 0;

function reiniciarJuego() {
    puntos = 0;
    vidas = VIDAS_INICIALES;
    indices = preguntas.map((_, i) => i);
    indices = indices.sort(() => Math.random() - 0.5);
    indiceActual = 0;
    mostrarPregunta();
}

function mostrarPregunta() {
    if (indiceActual < indices.length) {
        const idx = indices[indiceActual];
        document.getElementById("vidas").innerHTML = `Vidas: ${'❤️'.repeat(vidas)}${'🤍'.repeat(VIDAS_INICIALES - vidas)}`;
        document.getElementById("puntos").innerHTML = `Puntos: ${puntos}`;
        document.getElementById("pregunta").innerText = preguntas[idx];
        opciones[idx].forEach((op, i) => {
            const btn = document.getElementById(`op${i+1}`);
            btn.innerText = op;
            btn.disabled = false;
            btn.className = "";
        });
    } else {
        alert(`🎉 ¡Felicidades! Obtuviste ${puntos} puntos.`);
        reiniciarJuego();
    }
}

function verificarRespuesta(seleccion) {
    const idx = indices[indiceActual];
    const correcta = correctas[idx];

    for (let i = 0; i < 3; i++) {
        document.getElementById(`op${i+1}`).disabled = true;
    }

    if (seleccion === correcta) {
        puntos += PUNTOS_POR_PREGUNTA;
        document.getElementById(`op${seleccion+1}`).classList.add("correcto");
        setTimeout(() => {
            indiceActual++;
            mostrarPregunta();
        }, 800);
    } else {
        vidas--;
        document.getElementById(`op${seleccion+1}`).classList.add("incorrecto");
        if (vidas <= 0) {
            alert("💀 ¡Perdiste todas tus vidas! El juego se reiniciará.");
            reiniciarJuego();
        } else {
            setTimeout(mostrarPregunta, 800);
        }
    }
}

// Inicia el juego al abrir la página
reiniciarJuego();
