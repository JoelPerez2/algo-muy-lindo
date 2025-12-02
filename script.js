document.addEventListener("DOMContentLoaded", () => {
  const boton = document.getElementById("botonAmor");
  const corazon = document.getElementById("corazon");
  const contenedorFlotantes = document.getElementById("corazones-flotantes");

  // Tu lógica existente
  boton.addEventListener("click", () => {
    corazon.classList.remove("oculto");
    corazon.classList.add("visible");

    for (let i = 0; i < 10; i++) {
      crearCorazonFlotante();
    }
  });

  function crearCorazonFlotante() {
    const corazon = document.createElement("div");
    corazon.classList.add("corazon-flotante");
    corazon.innerText = "❤️";
    corazon.style.left = Math.random() * 100 + "vw";
    corazon.style.top = "100vh";
    contenedorFlotantes.appendChild(corazon);

    setTimeout(() => {
      corazon.remove();
    }, 4000);
  }

  // ✨ NUEVO: Lógica para abrir el sobre
  const envelope = document.getElementById("envelope");
  envelope.addEventListener("click", () => {
    envelope.classList.add("open");
  });
});

function crearCorazonFlotante() {
  const corazon = document.createElement("div");
  corazon.classList.add("corazon-flotante");
  corazon.innerText = "❤️";

  // Posición aleatoria horizontal
  corazon.style.left = Math.random() * 100 + "vw";
  // Siempre empieza desde abajo
  corazon.style.top = "100vh";

  // Opcional: tamaño aleatorio entre 20px y 40px
  corazon.style.fontSize = (20 + Math.random() * 20) + "px";

  // Opcional: rotación aleatoria inicial
  corazon.style.transform = `rotate(${Math.random() * 360}deg)`;

  contenedorFlotantes.appendChild(corazon);

  // Eliminar el corazón después de que termine la animación
  setTimeout(() => {
    corazon.remove();
  }, 4000);
}