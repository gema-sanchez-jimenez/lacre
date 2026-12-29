/* blog.js: filtra los artículos por tema usando el atributo data-tema de cada uno. */
document.addEventListener("DOMContentLoaded", () => {
  const botones = document.querySelectorAll("#filtros button");
  const articulos = document.querySelectorAll("#articulos article");
  const estado = document.getElementById("filtros-estado");

  function filtrar(tema) {
    let visibles = 0;
    articulos.forEach((articulo) => {
      const mostrar = tema === "todos" || articulo.dataset.tema === tema;
      articulo.hidden = !mostrar;
      if (mostrar) visibles++;
    });
    botones.forEach((boton) => boton.setAttribute("aria-pressed", String(boton.dataset.tema === tema)));
    estado.textContent = visibles === 1 ? "1 artículo" : `${visibles} artículos`;
  }

  botones.forEach((boton) => boton.addEventListener("click", () => filtrar(boton.dataset.tema)));
  filtrar("todos");
});
