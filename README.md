# Lacre

Práctica 2, «Tu primera startup digital». Lacre es una startup ficticia de informática forense que precinta pruebas digitales con su huella SHA-256 para que cualquier cambio posterior se note.

- **Web publicada:** `https://TU-USUARIO.github.io/lacre/`
- **Repositorio:** `https://github.com/TU-USUARIO/lacre`
- **Integrante:** Gema Sánchez, CEO ([9508351@alumnos.ufv.es](mailto:9508351@alumnos.ufv.es))

## Índice

1. [Descripción de la startup](#1-descripción-de-la-startup)
2. [Diseño del producto](#2-diseño-del-producto)
3. [Mapa de navegación](#3-mapa-de-navegación)
4. [Arquitectura del proyecto](#4-arquitectura-del-proyecto)
5. [Criterios de asignación de roles](#5-criterios-de-asignación-de-roles)
6. [Tecnologías utilizadas](#6-tecnologías-utilizadas)
7. [Decisiones técnicas](#7-decisiones-técnicas)
8. [Selección de socios](#8-selección-de-socios)
9. [Problemas encontrados](#9-problemas-encontrados)
10. [Conclusiones](#10-conclusiones)

## 1. Descripción de la startup

El nombre viene de la cera con la que se cerraban las cartas. El sello no impedía abrirlas, pero hacía imposible disimularlo. Lacre aplica esa idea a mensajes, correos y archivos.

**Misión.** Que cualquier persona pueda conservar una prueba digital con las garantías que pediría un perito, aunque no sepa de informática.

**Modelo de negocio.** Pago por evidencia para particulares, suscripción para despachos y empresas, y formación. Verificar un acta es gratis.

## 2. Diseño del producto

**Por qué este producto.** La Práctica 1 trató la informática forense. De sus fases (identificar, conservar, analizar y presentar) se ha elegido la conservación, porque es la que suele quedar en manos de alguien sin formación.

**Problema.** En los primeros minutos una prueba se reenvía, se renombra o se guarda encima, y nadie apunta quién la ha tenido. Un perito puede analizarla después, pero no puede reconstruir un historial que no existe.

**Necesidades de los usuarios.**

| Usuario | Necesita | Cómo responde Lacre |
| --- | --- | --- |
| Despacho de abogados | Conservar un chat en la primera reunión | Asistente de captura y acta comprensible |
| Pyme | Guardar registros y correos tras un incidente | Instrucciones por tipo de prueba y registro de custodia |
| Perito | Recibir material identificado y fechado | Paquete con original, acta y registro |
| Particular | Resolver un caso concreto | Pago por evidencia, sin suscripción |

**Propuesta de valor.** Una prueba sellada se comprueba, no se cree. Se recalcula la huella y se compara, sin depender de Lacre.

**Límites.** El sello no dice si el contenido es verdad ni si se manipuló antes de sellarlo, y no sustituye a un perito. La web lo explica porque prometer más sería engañoso.

**Qué funciona y qué no.** La demostración calcula y compara huellas reales. El sello de tiempo cualificado, el almacenamiento cifrado y el registro de custodia forman parte del producto imaginado y no están implementados.

## 3. Mapa de navegación

![Mapa de navegación](images/sitemap.svg)

La versión con enlaces está en [`public/sitemap.html`](public/sitemap.html). Cualquier página está como mucho a tres clics de la portada.

## 4. Arquitectura del proyecto

```text
index.html          Página principal
404.html            Error para rutas inexistentes
public/             Páginas secundarias
css/
  global.css        Estilos compartidos por todas las páginas
  inicio.css        Portada y demostración
  producto.css      Banco de pruebas, planes y calculadora
  paginas.css       Resto de páginas
  fuentes/          Tipografías y sus licencias
js/
  sello.js          Calcula la huella y dibuja el sello
  inicio.js         Demostración de la portada
  producto.js       Banco de pruebas y calculadora de planes
  blog.js           Filtro de artículos
  contacto.js       Validación del formulario
  menu.js           Menú para pantallas estrechas
images/             Retrato, logotipo, sellos y mapa de navegación
```

## 5. Criterios de asignación de roles

El proyecto es individual, así que Gema Sánchez asume todas las responsabilidades. Se le asigna el rol de CEO porque el trabajo principal es decidir qué problema se resuelve, para quién y qué no debe prometer el producto.

| Área | Responsabilidad en la práctica | Por qué encaja |
| --- | --- | --- |
| Dirección | Definir producto, planes y mensaje | Interés por la ciberseguridad y la informática forense |
| Producto y tecnología | HTML, CSS, JavaScript y publicación | Segundo curso de Ingeniería Informática |
| Laboratorio forense | Contenido sobre huellas y cadena de custodia | Continuidad con la Práctica 1 |
| Legal y clientes | Textos legales, preguntas frecuentes y contacto | Necesario para que la web sea completa y honesta |

## 6. Tecnologías utilizadas

- **HTML.** Estructura y contenido, con etiquetas semánticas (`nav`, `main`, `article`, `details`). Las preguntas frecuentes se despliegan con `details`, sin JavaScript.
- **CSS.** Paleta de morados y lilas definida con variables, rejillas con Grid y Flexbox, y adaptación a móvil con consultas de medios.
- **JavaScript.** Sin librerías. Demostración de sellado, calculadora, filtros, validación y menú.
- **Web Crypto API.** Función del navegador que calcula SHA-256 (`crypto.subtle.digest`).
- **SVG.** Logotipo, mapa de navegación y sellos. Los sellos se generan a partir de los 32 bytes de la huella.
- **Git y GitHub Pages.** Control de versiones y publicación.
- **Tipografías.** Young Serif, Instrument Sans y Spline Sans Mono, con licencia abierta OFL.
- **Asistente de IA (Claude).** Usado para redactar textos y escribir el código a partir de las decisiones y los datos del proyecto. La fotografía es real y solo se ha recortado.

**Aprendizajes principales.** Qué garantiza un hash y qué no, cómo trabajar con código asíncrono y archivos en el navegador, y cómo afectan las rutas relativas a un sitio publicado en una subcarpeta.

## 7. Decisiones técnicas

- **Demostración real en la portada.** Explica el producto mejor que un texto: se cambia una letra y el sello se rompe.
- **Nada sale del navegador.** Los archivos y el formulario se procesan en local. El formulario prepara un correo que la persona decide si envía.
- **Páginas HTML independientes.** Sin herramientas de compilación, el repositorio se entiende abriendo los archivos. A cambio, la cabecera y el pie se repiten en cada página.
- **Tipografías propias.** Se sirven desde el repositorio para no enviar datos de las visitas a terceros.
- **Funciona sin JavaScript en lo básico.** Todo el contenido y la navegación siguen disponibles. Solo se pierden las partes interactivas.
- **Accesibilidad.** Enlace para saltar al contenido, foco visible, errores asociados a su campo y avisos para lectores de pantalla.

## 8. Selección de socios

Son empresas reales usadas como referencia. No existe ningún acuerdo con ellas y la web lo indica.

| Empresa | Relación con el proyecto | Valor en el ecosistema |
| --- | --- | --- |
| [Firmaprofesional](https://firmaprofesional.com/) | Emite sellos de tiempo cualificados | La fecha la da un tercero |
| [Sleuth Kit Labs](https://sleuthkit.org/) | Crea Autopsy, de código abierto | Verificación accesible para cualquiera |
| [Magnet Forensics](https://www.magnetforensics.com/) | Análisis de ordenadores, móviles y nube | Trabajo del laboratorio tras la captura |
| [Exterro](https://www.exterro.com/) | Familia FTK y eDiscovery | Une al equipo técnico con el jurídico |
| [MSAB](https://www.msab.com/) | Extracción y análisis de móviles | Muchas pruebas nacen en un teléfono |

Se han elegido para cubrir pasos distintos: fecha, análisis abierto, laboratorio, equipo jurídico y móviles.

## 9. Problemas encontrados

| Problema | Solución |
| --- | --- |
| La página 404 se muestra en cualquier ruta, y las rutas relativas a CSS e imágenes fallan | `404.html` lleva los estilos dentro y calcula el enlace de vuelta según la carpeta del repositorio |
| `crypto.subtle` solo existe en contextos seguros (HTTPS o local) | Se comprueba antes de usarlo y se muestra un aviso. GitHub Pages sirve por HTTPS |
| Al escribir deprisa, un cálculo antiguo podía llegar después de uno nuevo | Se descarta el resultado si el texto ha cambiado mientras tanto |
| Un sello ya roto debía partirse sin que se viera la grieta cuando está entero | El SVG tiene dos mitades que se solapan media unidad y CSS las separa |
| En móvil, la tabla comparativa dejaba fuera la columna más importante | Versión compacta que cabe en 390 px. La tabla de planes se desplaza en horizontal |
| La foto original era una imagen de móvil con fondo muy cargado | Recorte vertical, sin retoques |
| Sin servidor, el formulario no puede enviar mensajes | Validación en el navegador y enlace `mailto:` con la consulta ya escrita |

## 10. Conclusiones

**Producto.** Lacre parte de una idea que se explica en una frase y se puede comprobar en la propia web. Limitarse a la conservación ha permitido hacer una demostración real en lugar de una maqueta.

**Decisiones técnicas.** HTML, CSS y JavaScript sin librerías han sido suficientes. Lo menos cómodo es mantener la cabecera repetida en todas las páginas; con más páginas convendría un generador de sitios estáticos.

**Organización.** Al ser un proyecto individual no ha habido que repartir tareas, pero sí separarlas: primero la estructura y el contenido, después el diseño y la interacción. Ese orden se refleja en los dos commits principales.

**Conocimientos.** La idea más útil es que la integridad, la fecha y la autoría de una prueba son cosas distintas, y que cada una necesita su propio mecanismo.

## Licencia

Código con licencia [MIT](LICENSE). La fotografía y los datos personales de Gema Sánchez quedan excluidos. Las tipografías conservan su licencia en `css/fuentes/`.
