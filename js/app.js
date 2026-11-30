// Interacción básica del formulario de contacto
const formulario = document.querySelector("#formulario-contacto");
const mensaje = document.querySelector("#mensaje-formulario");
const anio = document.querySelector("#anio");

anio.textContent = new Date().getFullYear();

formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const datos = new FormData(formulario);
  const nombre = datos.get("nombre").trim();
  const clase = datos.get("clase");

  mensaje.textContent = `¡Gracias, ${nombre}! Hemos recibido tu interés por las clases de ${clase}.`;
  formulario.reset();
});
