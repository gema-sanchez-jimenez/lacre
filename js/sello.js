/* sello.js
   Funciones compartidas: calcular una huella SHA-256 y dibujar el sello de lacre
   que le corresponde. Las usan la portada (inicio.js) y el banco de pruebas (producto.js). */

/* Recibe un texto o un ArrayBuffer y devuelve la huella como 64 caracteres hexadecimales. */
async function calcularHuella(contenido) {
  const bytes = typeof contenido === "string" ? new TextEncoder().encode(contenido) : contenido;
  const resultado = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(resultado))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

/* "a3ff..." -> [163, 255, ...]  (32 números entre 0 y 255) */
function huellaABytes(huella) {
  return huella.match(/../g).map((par) => parseInt(par, 16));
}

/* Borde del sello: cada byte empuja un punto del círculo hacia fuera.
   Los puntos se unen con curvas de Bézier (Catmull-Rom) para que parezca cera. */
function contornoSello(bytes) {
  const total = bytes.length;
  const puntos = bytes.map((byte, i) => {
    const vecino = bytes[(i + 1) % total];
    const radio = 84 + ((byte * 0.65 + vecino * 0.35) / 255) * 18;
    const angulo = (i / total) * Math.PI * 2;
    return [Math.cos(angulo) * radio, Math.sin(angulo) * radio];
  });
  const punto = (i) => puntos[(i + total) % total];
  const n = (valor) => valor.toFixed(1);

  let trazo = `M${n(puntos[0][0])} ${n(puntos[0][1])}`;
  for (let i = 0; i < total; i++) {
    const [p0, p1, p2, p3] = [punto(i - 1), punto(i), punto(i + 1), punto(i + 2)];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    trazo += `C${n(c1[0])} ${n(c1[1])} ${n(c2[0])} ${n(c2[1])} ${n(p2[0])} ${n(p2[1])}`;
  }
  return trazo + "Z";
}

/* Cinco anillos interiores. Cinco bytes por anillo deciden sus cortes, como en una huella dactilar. */
function anillosSello(bytes) {
  let anillos = "";
  for (let i = 0; i < 5; i++) {
    const radio = 34 + i * 9;
    const cortes = bytes.slice(i * 5, i * 5 + 5).flatMap((byte) => [6 + (byte % 34), 6 + (byte >> 6) * 2]);
    const giro = (bytes[25 + i] / 255) * 360;
    anillos += `<circle r="${radio}" stroke-dasharray="${cortes.join(" ")}" transform="rotate(${giro.toFixed(0)})"/>`;
  }
  return `<g fill="none" stroke="#b993e8" stroke-width="3" stroke-linecap="round">${anillos}</g>`;
}

/* Devuelve el SVG completo. Está formado por dos mitades recortadas por la misma grieta:
   con el sello íntegro encajan, y al romperse el CSS las separa. */
let contadorSellos = 0;
function dibujarSello(huella) {
  const bytes = huellaABytes(huella);
  const id = `sello-${++contadorSellos}`;
  const contorno = contornoSello(bytes);
  const letra = "M-11 -17H4V-13H0V11H9L11 4H15V17H-11V13H-7V-13H-11Z";
  const cuerpo = `
    <path d="${contorno}" fill="#3f1370" transform="translate(0 4)"/>
    <path d="${contorno}" fill="#6d28a8"/>
    <circle r="77" fill="#5a1d92"/>
    <path d="M-66 -40A77 77 0 0 1 40 -66" fill="none" stroke="#a873dd" stroke-width="2.5" stroke-linecap="round"/>
    ${anillosSello(bytes)}
    <path d="${letra}" fill="#ecdffb"/>`;
  return `<svg class="sello" xmlns="http://www.w3.org/2000/svg" viewBox="-115 -115 230 230" role="img" aria-label="Sello de lacre">
  <defs>
    <clipPath id="${id}-a"><path d="M-115 -115H18.4L4.4 -62L22.4 -30L-5.6 6L14.4 44L-7.6 80L6.4 115H-115Z"/></clipPath>
    <clipPath id="${id}-b"><path d="M115 -115H18L4 -62L22 -30L-6 6L14 44L-8 80L6 115H115Z"/></clipPath>
  </defs>
  <g class="sello__mitad sello__mitad--a"><g clip-path="url(#${id}-a)">${cuerpo}</g></g>
  <g class="sello__mitad sello__mitad--b"><g clip-path="url(#${id}-b)">${cuerpo}</g></g>
</svg>`;
}

/* Escribe una huella en grupos de 8 y marca los caracteres que no coinciden con la de referencia. */
function pintarHuella(elemento, huella, referencia) {
  elemento.textContent = "";
  for (let i = 0; i < huella.length; i += 8) {
    const grupo = document.createElement("span");
    for (let j = i; j < i + 8; j++) {
      if (referencia && referencia[j] !== huella[j]) {
        const marca = document.createElement("mark");
        marca.textContent = huella[j];
        grupo.append(marca);
      } else {
        grupo.append(huella[j]);
      }
    }
    elemento.append(grupo);
  }
}
