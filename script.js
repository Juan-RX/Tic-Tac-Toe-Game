let jugadorActual = "X";
let juegoActivo = true;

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
      });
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


