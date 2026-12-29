/* menu.js: menú desplegable en pantallas estrechas.
   La clase "con-menu" solo se añade si hay JavaScript; sin él, los enlaces quedan siempre visibles. */
document.addEventListener("DOMContentLoaded", () => {
  const boton = document.getElementById("menu-boton");
  const menu = document.getElementById("menu");
  const estrecha = window.matchMedia("(max-width: 52rem)");

  function abrir(estado) {
    menu.classList.toggle("abierto", estado);
    boton.setAttribute("aria-expanded", String(estado));
    boton.textContent = estado ? "Cerrar" : "Menú";
  }
  function ajustar() {
    boton.hidden = !estrecha.matches;
    abrir(false);
  }

  document.body.classList.add("con-menu");
  boton.addEventListener("click", () => abrir(!menu.classList.contains("abierto")));
  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && menu.classList.contains("abierto")) {
      abrir(false);
      boton.focus();
    }
  });
  estrecha.addEventListener("change", ajustar);
  ajustar();
});
