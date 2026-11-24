# Proyecto PR2 - Programación Web

Este proyecto forma parte de la asignatura de Programación Web de la UOC.

Los ficheros de este repositorio son la base de la práctica. El enunciado válido es el que está en el aula correspondiente (aula.uoc.edu).

## Qué contiene

| Carpeta / fichero | Contenido | ¿Qué tenéis que hacer? |
|---|---|---|
| `html/` | Las cinco páginas de la aplicación, ya maquetadas: formularios, menú, filtros y contenedores vacíos. | Podéis modificarlas para mejorar el diseño, pero **conservad los `id` de los elementos que ya existen**. |
| `css/styles.css` | Hoja de estilos base, inspirada en tvmaze.com: colores, tipografía, menú e indicador de carga. | Completar los estilos del resto de la aplicación. En el fichero se indican las clases que usa el HTML. |
| `js/config.js` | URL de la API y valores configurables (tamaño del catálogo, reintentos, caché…). | Nada, salvo añadir las constantes que necesitéis. |
| `js/datos.js` | Poblaciones y códigos postales para el registro. | Nada. |
| `js/api.js` | Funciones `delay` y `fetchWithRetry` (hechas) y esqueleto del catálogo y de los episodios. | Implementar `loadCatalog` y `loadEpisodes`. |
| `js/utils.js` | Funciones de la PRA1 que se reutilizan y funciones nuevas (`isEpisodeAired`, `stripHtml`, `formatRelative`, `sortByNextAiring`). | Implementarlas (podéis partir de vuestra PRA1 o de la solución oficial). |
| `js/clases.js` | Esqueleto de las clases `Show`, `Progress`, `ShowList` y `User`. | Implementarlas (podéis partir de vuestra PRA1 o de la solución oficial). |
| `js/index.js`, `registro.js`, `series.js`, `misseries.js`, `detalle.js`, `menu.js` | Lógica de cada página, con comentarios de los pasos que hay que implementar. | Implementarla. |
| `img/no-image.svg` | Imagen por defecto para las series sin imagen. | Nada. |

## Instrucciones de uso

1. Clona el repositorio en tu máquina local (o descárgalo con **Code → Download ZIP**).
2. Abre la carpeta del proyecto en Visual Studio Code.
3. Ejecuta la aplicación con un servidor local, por ejemplo con la extensión **Live Server**: botón derecho sobre `html/index.html` → *Open with Live Server*.

Es recomendable usar un servidor local en lugar de abrir los ficheros directamente con doble clic (`file://`): así `localStorage` y las peticiones a la API se comportan como en una web publicada.

### Consejos para depurar

- En las herramientas de desarrollo del navegador (F12), la pestaña **Application** (Chrome) o **Almacenamiento** (Firefox) muestra el contenido de `localStorage`, y permite borrarlo para probar la carga inicial desde la API.
- La pestaña **Network** (Red) muestra cada petición a la API. Es la forma de comprobar que, si el catálogo y los episodios ya están guardados, no se hace ninguna petición.

## Requisitos

- Haber trabajado los contenidos de las PEC 3 y 4 (JavaScript en aplicaciones web).
- Tener la PRA1 resuelta, o partir de su solución oficial: sus clases y funciones son el punto de partida de `clases.js` y `utils.js`.

## Referencias

### API de TVmaze

- [Documentación de la API de TVmaze](https://www.tvmaze.com/api) (en inglés)

### Peticiones asíncronas

- [Usar Fetch](https://developer.mozilla.org/es/docs/Web/API/Fetch_API/Using_Fetch)
- [`async` / `await`](https://developer.mozilla.org/es/docs/Learn/JavaScript/Asynchronous/Promises)
- [`Promise`](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Promise)
- [`try...catch`](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Statements/try...catch)
- [Código 429 Too Many Requests](https://developer.mozilla.org/es/docs/Web/HTTP/Status/429)

### Almacenamiento

- [`localStorage`](https://developer.mozilla.org/es/docs/Web/API/Window/localStorage)
- [`JSON.stringify`](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify) (incluye cómo funciona el método `toJSON`) y [`JSON.parse`](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse)

### DOM y eventos

- [`document.getElementById`](https://developer.mozilla.org/es/docs/Web/API/Document/getElementById) y [`document.createElement`](https://developer.mozilla.org/es/docs/Web/API/Document/createElement)
- [`textContent`](https://developer.mozilla.org/es/docs/Web/API/Node/textContent) (y por qué es preferible a `innerHTML` con datos externos)
- [`DOMParser`](https://developer.mozilla.org/es/docs/Web/API/DOMParser)
- [`addEventListener`](https://developer.mozilla.org/es/docs/Web/API/EventTarget/addEventListener)
- [`URLSearchParams`](https://developer.mozilla.org/es/docs/Web/API/URLSearchParams) (para leer el `id` de la URL en el detalle)
- [Atributo `hidden`](https://developer.mozilla.org/es/docs/Web/HTML/Global_attributes/hidden)

### Formularios

- [Expresiones regulares](https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Regular_expressions) (para validar el email y la contraseña)

### Seguridad

- [Cross-site scripting (XSS)](https://developer.mozilla.org/es/docs/Glossary/Cross-site_scripting)

## Autores

- Kepa Sarasola Bengoetxea y Vicent Moncho Mas
