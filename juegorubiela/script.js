let puntos = 0;
let vidas = 3;

const puntosDiv = document.getElementById('puntos');
const vidasDiv = document.getElementById('vidas');
const gameOver = document.getElementById('game-over');
const reiniciar = document.getElementById('reiniciar');

// Imagen de pájaro animado (de la web)
const birdImg = "https://img.freepik.com/psd-gratis/colibri-esta-aislado_23-2151845446.jpg";

function crearPajaro() {
  if (vidas <= 0) return;

  const pajaro = document.createElement("img");
  pajaro.src = birdImg;
  pajaro.className = "pajaro";

  const startY = Math.random() * (window.innerHeight - 100);
  const duracion = 7000 + Math.random() * 4000;

  pajaro.style.top = `${startY}px`;
  pajaro.style.left = "-100px";

  document.body.appendChild(pajaro);

  // Animación de vuelo
  pajaro.animate(
    [{ left: "-100px" }, { left: window.innerWidth + "px" }],
    { duration: duracion, easing: "linear" }
  );

  // Si se escapa, pierdes vida
  setTimeout(() => {
    if (document.body.contains(pajaro)) {
      pajaro.remove();
      perderVida();
    }
  }, duracion);

  // Al hacer clic: sumar puntos y eliminar
  pajaro.addEventListener("click", () => {
    puntos += 10;
    puntosDiv.textContent = "Puntos: " + puntos;
    pajaro.style.transform = "scale(0)";
    setTimeout(() => pajaro.remove(), 200);
  });
}

function perderVida() {
  vidas--;
  if (vidas < 0) vidas = 0;
  vidasDiv.innerHTML = "Vidas: " + "❤️".repeat(vidas);

  if (vidas === 0) {
    terminarJuego();
  }
}

function terminarJuego() {
  gameOver.style.display = "block";
  reiniciar.style.display = "block";
}

reiniciar.addEventListener("click", () => {
  puntos = 0;
  vidas = 3;
  puntosDiv.textContent = "Puntos: 0";
  vidasDiv.innerHTML = "Vidas: ❤️❤️❤️";
  gameOver.style.display = "none";
  reiniciar.style.display = "none";
  iniciarJuego();
});

function iniciarJuego() {
  const intervalo = setInterval(() => {
    if (vidas > 0) {
      crearPajaro();
    } else {
      clearInterval(intervalo);
    }
  }, 1500);
}

iniciarJuego();
