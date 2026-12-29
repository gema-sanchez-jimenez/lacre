/* contacto.js: validación del formulario y preparación del correo.
   No se envía nada desde la web: al terminar se abre el programa de correo de la persona. */
document.addEventListener("DOMContentLoaded", () => {
  const DESTINO = "9508351@alumnos.ufv.es";
  const formulario = document.getElementById("formulario");
  const confirmacion = document.getElementById("confirmacion");
  const mensaje = document.getElementById("mensaje");
  const contador = document.getElementById("contador");
  const motivo = document.getElementById("motivo");

  // Cada regla devuelve el texto del error, o una cadena vacía si el campo está bien.
  const reglas = {
    nombre: (campo) => (campo.value.trim().length >= 2 ? "" : "Escribe tu nombre."),
    email: (campo) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(campo.value.trim()) ? "" : "Escribe un correo completo, como nombre@dominio.es.",
    motivo: (campo) => (campo.value ? "" : "Elige el motivo de tu consulta."),
    mensaje: (campo) => {
      const largo = campo.value.trim().length;
      return largo >= 20 ? "" : `Cuéntanos un poco más: faltan ${20 - largo} caracteres.`;
    },
    privacidad: (campo) => (campo.checked ? "" : "Marca la casilla para continuar."),
  };

  function validar(id) {
    const campo = document.getElementById(id);
    const texto = reglas[id](campo);
    let error = document.getElementById(`${id}-error`);
    if (!error) {
      error = document.createElement("p");
      error.id = `${id}-error`;
      error.className = "campo__error";
      campo.closest(".campo").append(error);
      const ayuda = campo.getAttribute("aria-describedby");
      campo.setAttribute("aria-describedby", ayuda ? `${ayuda} ${error.id}` : error.id);
    }
    error.textContent = texto;
    error.hidden = !texto;
    campo.setAttribute("aria-invalid", String(Boolean(texto)));
    return !texto;
  }

  // La validación propia sustituye a los avisos del navegador.
  formulario.noValidate = true;
  mensaje.setAttribute("aria-describedby", "contador");

  // Se avisa al salir de un campo ya escrito y se corrige mientras se escribe.
  Object.keys(reglas).forEach((id) => {
    const campo = document.getElementById(id);
    campo.addEventListener("blur", () => { if (campo.value && campo.type !== "checkbox") validar(id); });
    campo.addEventListener("input", () => { if (campo.getAttribute("aria-invalid") === "true") validar(id); });
  });

  mensaje.addEventListener("input", () => {
    contador.textContent = `${mensaje.value.length.toLocaleString("es-ES")} de 1.000 caracteres.`;
  });

  // Los botones "Solicitar una demostración" llegan con ?motivo=demo.
  const pedido = new URLSearchParams(location.search).get("motivo");
  if (Array.from(motivo.options).some((opcion) => opcion.value && opcion.value === pedido)) motivo.value = pedido;

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const conError = Object.keys(reglas).filter((id) => !validar(id));
    if (conError.length) {
      document.getElementById(conError[0]).focus();
      return;
    }

    const asunto = motivo.selectedOptions[0].textContent;
    const datos = [
      ["Nombre", formulario.nombre.value.trim()],
      ["Correo", formulario.email.value.trim()],
      ["Organización", formulario.organizacion.value.trim()],
      ["Motivo", asunto],
      ["Mensaje", mensaje.value.trim()],
    ].filter(([, valor]) => valor);

    const resumen = document.getElementById("resumen");
    resumen.textContent = "";
    datos.forEach(([nombre, valor]) => {
      const dt = document.createElement("dt");
      const dd = document.createElement("dd");
      dt.textContent = nombre;
      dd.textContent = valor; // textContent evita que se interprete HTML
      resumen.append(dt, dd);
    });

    const cuerpo = datos.map(([nombre, valor]) => `${nombre}: ${valor}`).join("\r\n");
    document.getElementById("abrir-correo").href =
      `mailto:${DESTINO}?subject=${encodeURIComponent(`Lacre: ${asunto}`)}&body=${encodeURIComponent(cuerpo)}`;

    formulario.hidden = true;
    confirmacion.hidden = false;
    confirmacion.focus();
  });

  document.getElementById("editar").addEventListener("click", () => {
    confirmacion.hidden = true;
    formulario.hidden = false;
    formulario.nombre.focus();
  });
});
