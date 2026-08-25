let jugadorActual = "X";
let juegoActivo = true;
let jugarCPU = false;

const selectModoJuego = document.getElementById("modo-juego");
selectModoJuego.addEventListener("change", (event) => {
  jugarCPU = event.target.value === "PvE";
  btnReinicio.click(); // Reiniciar el juego al cambiar el modo
});

let matriz = [
  ["", "", ""],
  ["", "", ""],
  ["", "", ""]
];


//La función va a revisar alguna de estas combinaciones, si los 3 valores son iguales, entonces el jugador que los haya colocado gana la partida.
let combinacionesGanadoras = [
  [[0, 0], [0, 1], [0, 2]], // Primera fila
  [[1, 0], [1, 1], [1, 2]], // Segunda fila
  [[2, 0], [2, 1], [2, 2]], // Tercera fila

  [[0, 0], [1, 0], [2, 0]], // Primera columna
  [[0, 1], [1, 1], [2, 1]], // Segunda columna
  [[0, 2], [1, 2], [2, 2]], // Tercera columna  

  [[0, 0], [1, 1], [2, 2]], // Diagonal principal
  [[0, 2], [1, 1], [2, 0]]  // Diagonal secundaria
]

const table = document.getElementById("tablero");


table.addEventListener("click", (event) => {

  if (jugarCPU && jugadorActual === "0") {
    return; // Si es el turno de la CPU, no permitir que el jugador haga clic
  }

  const clickCelda = event.target;

  if (clickCelda.classList.contains("celda") && clickCelda.textContent === "") {
    const fila = clickCelda.getAttribute("data-fila");
    const columna = clickCelda.getAttribute("data-columna");

    event.target.textContent = jugadorActual;
    matriz[fila][columna] = jugadorActual;
    revisarJuego();

    if (juegoActivo) {
      cambiarJugador();
    }
  }
}
);

const btnReinicio = document.getElementById("btn-reinicio");
btnReinicio.addEventListener("click", () => {
  jugadorActual = "X";
  juegoActivo = true;

  matriz.forEach(fila => fila.fill(""));

  const celdas = document.querySelectorAll(".celda");
  celdas.forEach(celda => {
    celda.innerText = "";
  });
});


function cambiarJugador() {
  jugadorActual = jugadorActual === "X" ? "O" : "X";

  if (juegoActivo && jugarCPU && jugadorActual === "O") {
    setTimeout(movimientoCPU, 500); // Llamar a la función de movimiento de la CPU después de 500 ms
  }
}

function movimientoCPU() {

  let movimientosDisponibles = [];

  for (let fila = 0; fila < 3; fila++) {
    for (let columna = 0; columna < 3; columna++) {
      if (matriz[fila][columna] === "") {
        movimientosDisponibles.push({ fila: fila, columna: columna });
      }
    }
  }

  if (movimientosDisponibles.length === 0) return;

  const movimientoAleatorio = Math.floor(Math.random() * movimientosDisponibles.length);
  const movimiento = movimientosDisponibles[movimientoAleatorio];

  const fila = movimiento.fila;
  const columna = movimiento.columna;

  matriz[fila][columna] = jugadorActual;

  const botonVisual = document.querySelector(`.celda[data-fila="${fila}"][data-columna="${columna}"]`);
  botonVisual.textContent = jugadorActual;

  revisarJuego();
  if (juegoActivo) {
    cambiarJugador();
  }
}

function revisarJuego() {
  //Revisar si un jugador ha ganado
  for (let i = 0; i < combinacionesGanadoras.length; i++) {
    const combinacion = combinacionesGanadoras[i];

    const [Fila1, Columna1] = combinacion[0];
    const [Fila2, Columna2] = combinacion[1];
    const [Fila3, Columna3] = combinacion[2];

    const valor1 = matriz[Fila1][Columna1];
    const valor2 = matriz[Fila2][Columna2];
    const valor3 = matriz[Fila3][Columna3];

    if (valor1 !== "" && valor1 === valor2 && valor2 === valor3) {
      setTimeout(() => {
        alert(`¡El jugador ${valor1} ha ganado!`);
      }, 100);
      juegoActivo = false;
      return;
    }
  }

  //Revisar si hay empate
  const empate = matriz.every(fila => fila.every(celda => celda !== ""));
  if (empate) {
    setTimeout(() => {
      alert("¡Empate!");
    });
    juegoActivo = false;
  }

}



