/* producto.js: banco de pruebas con archivos reales y calculadora de planes. */

/* Banco de pruebas: todo ocurre en el navegador, el archivo no se envía. */
document.addEventListener("DOMContentLoaded", () => {
  const LIMITE = 200 * 1024 * 1024; // 200 MB, para no agotar la memoria
  const original = document.getElementById("archivo-original");
  const copia = document.getElementById("archivo-copia");
  const acta = document.getElementById("acta");
  const actaSello = document.getElementById("acta-sello");
  const resultado = document.getElementById("banco-resultado");
  let sellado = null;

  function avisar(texto, mal = false) {
    resultado.textContent = texto;
    resultado.classList.toggle("mal", mal);
  }

  async function huellaDeArchivo(archivo) {
    if (!window.crypto || !crypto.subtle) throw new Error("Tu navegador no permite calcular huellas en esta dirección. Abre la web con https.");
    if (archivo.size > LIMITE) throw new Error("El archivo supera los 200 MB. Elige uno más pequeño.");
    try {
      return await calcularHuella(await archivo.arrayBuffer());
    } catch {
      throw new Error("No se ha podido leer el archivo. Comprueba que sigue en su sitio y vuelve a elegirlo.");
    }
  }

  function tamano(bytes) {
    if (bytes < 1024) return `${bytes} bytes`;
    const [valor, unidad] = bytes < 1024 ** 2 ? [bytes / 1024, "KB"] : [bytes / 1024 ** 2, "MB"];
    return `${valor.toLocaleString("es-ES", { maximumFractionDigits: 1 })} ${unidad}`;
  }

  original.addEventListener("change", async () => {
    const archivo = original.files[0];
    if (!archivo) return;
    try {
      const huella = await huellaDeArchivo(archivo);
      const ahora = new Date();
      sellado = { nombre: archivo.name, bytes: archivo.size, fecha: ahora, huella };
      document.getElementById("acta-nombre").textContent = archivo.name;
      document.getElementById("acta-tamano").textContent = tamano(archivo.size);
      document.getElementById("acta-fecha").textContent = ahora.toLocaleString("es-ES", { dateStyle: "long", timeStyle: "medium" });
      pintarHuella(document.getElementById("acta-hash"), huella);
      actaSello.classList.remove("roto");
      actaSello.innerHTML = dibujarSello(huella);
      acta.hidden = false;
      copia.disabled = false;
      copia.value = "";
      avisar("Archivo sellado. Ahora elige una copia para compararla.");
    } catch (error) {
      avisar(error.message, true);
    }
  });

  copia.addEventListener("change", async () => {
    const archivo = copia.files[0];
    if (!archivo || !sellado) return;
    try {
      const igual = (await huellaDeArchivo(archivo)) === sellado.huella;
      actaSello.classList.toggle("roto", !igual);
      avisar(
        igual
          ? `Coincide: «${archivo.name}» tiene exactamente el mismo contenido que el archivo sellado.`
          : `No coincide: «${archivo.name}» no tiene el mismo contenido que el archivo sellado.`,
        !igual
      );
    } catch (error) {
      avisar(error.message, true);
    }
  });

  document.getElementById("acta-descargar").addEventListener("click", () => {
    const texto = [
      "ACTA DE SELLADO (DEMOSTRACIÓN)",
      "",
      `Archivo: ${sellado.nombre}`,
      `Tamaño: ${sellado.bytes} bytes`,
      `Fecha según el reloj de este equipo (UTC): ${sellado.fecha.toISOString()}`,
      `SHA-256: ${sellado.huella}`,
      "",
      "Para comprobarla sin Lacre:",
      "  Windows (PowerShell): Get-FileHash archivo",
      "  macOS: shasum -a 256 archivo",
      "  Linux: sha256sum archivo",
      "",
      "Documento de un proyecto académico. No incluye sello de tiempo cualificado",
      "y no debe usarse como prueba en un procedimiento real.",
    ].join("\r\n");
    const enlace = document.createElement("a");
    enlace.href = URL.createObjectURL(new Blob([texto], { type: "text/plain;charset=utf-8" }));
    enlace.download = "acta-de-sellado.txt";
    enlace.click();
    setTimeout(() => URL.revokeObjectURL(enlace.href), 1000);
  });
});

/* Calculadora: compara los tres planes y marca el más barato en la tabla. */
const PLANES = [
  { nombre: "Caso único", cuota: 0, incluidas: 0, extra: 39 },
  { nombre: "Despacho", cuota: 79, incluidas: 30, extra: 3 },
  { nombre: "Organización", cuota: 240, incluidas: 200, extra: 1.5 },
];

function costeMensual(plan, evidencias) {
  return plan.cuota + Math.max(0, evidencias - plan.incluidas) * plan.extra;
}

document.addEventListener("DOMContentLoaded", () => {
  const control = document.getElementById("calc-numero");
  const valor = document.getElementById("calc-valor");
  const resultado = document.getElementById("calc-resultado");
  const filas = document.querySelectorAll(".planes tr");

  function calcular() {
    const evidencias = Number(control.value);
    const costes = PLANES.map((plan) => costeMensual(plan, evidencias));
    const mejor = costes.indexOf(Math.min(...costes));
    const euros = costes[mejor].toLocaleString("es-ES", { style: "currency", currency: "EUR" });
    valor.textContent = evidencias;
    resultado.textContent = `El plan más barato para ti es ${PLANES[mejor].nombre}: ${euros} al mes, sin IVA.`;
    filas.forEach((fila) => {
      Array.from(fila.children).forEach((celda, columna) => {
        celda.toggleAttribute("data-elegido", columna === mejor + 1);
      });
    });
  }

  control.addEventListener("input", calcular);
  calcular();
});
