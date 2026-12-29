/* inicio.js: demostración de la portada.
   Guarda la huella del mensaje original y la recalcula cada vez que se edita. */
document.addEventListener("DOMContentLoaded", async () => {
  const demo = document.getElementById("demo");
  const mensaje = document.getElementById("demo-mensaje");
  const estado = document.getElementById("demo-estado");
  const restaurar = document.getElementById("demo-restaurar");
  const sello = document.getElementById("demo-sello");
  const actual = document.getElementById("demo-actual");

  if (!window.crypto || !crypto.subtle) {
    mensaje.readOnly = true;
    estado.textContent = "Tu navegador no permite calcular huellas en esta dirección. Abre la web con https.";
    return;
  }

  // Firefox conserva el texto editado al recargar: partimos siempre del original.
  const textoOriginal = mensaje.defaultValue;
  mensaje.value = textoOriginal;
  const huellaOriginal = await calcularHuella(textoOriginal);
  pintarHuella(document.getElementById("demo-original"), huellaOriginal);
  sello.innerHTML = dibujarSello(huellaOriginal);

  async function comprobar() {
    const texto = mensaje.value;
    const huella = await calcularHuella(texto);
    if (texto !== mensaje.value) return; // se ha seguido escribiendo mientras se calculaba
    const integro = huella === huellaOriginal;
    pintarHuella(actual, huella, huellaOriginal);
    demo.classList.toggle("roto", !integro);
    restaurar.hidden = integro;
    const aviso = integro
      ? "Sello íntegro: el mensaje es el original."
      : "Sello roto: el mensaje ya no es el que se selló.";
    if (estado.textContent !== aviso) estado.textContent = aviso;
  }

  mensaje.addEventListener("input", comprobar);
  restaurar.addEventListener("click", () => {
    mensaje.value = textoOriginal;
    mensaje.focus();
    comprobar();
  });
});
