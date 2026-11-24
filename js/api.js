/**
 * api.js — Acceso a la API de TVmaze y caché
 *
 * Todas las peticiones a la API deben hacerse con fetchWithRetry.
 * Las funciones delay y fetchWithRetry se facilitan hechas.
 */

/* =====================================================
   FUNCIONES FACILITADAS
===================================================== */

/**
 * Devuelve una promesa que se resuelve pasados `ms` milisegundos.
 * Uso: await delay(1000);
 *
 * @param {number} ms
 * @returns {Promise<void>}
 */
function delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Hace una petición GET a la API y devuelve los datos de la respuesta.
 *
 * Si la API responde con un 429 (demasiadas peticiones), espera
 * API_RETRY_DELAY_MS y vuelve a intentarlo, hasta API_MAX_RETRIES veces.
 * Con cualquier otro error, o si se agotan los reintentos, lanza una
 * excepción que debe capturar quien la llame.
 *
 * @param {string} url - URL completa de la petición.
 * @param {number} [retriesLeft=API_MAX_RETRIES] - Reintentos que quedan.
 * @returns {Promise<any>} Datos de la respuesta (ya convertidos desde JSON).
 */
async function fetchWithRetry(url, retriesLeft = API_MAX_RETRIES) {
    const response = await fetch(url);

    if (response.ok) {
        return response.json();
    }

    if (response.status === 429 && retriesLeft > 0) {
        console.warn(`429 en ${url}. Reintento en ${API_RETRY_DELAY_MS} ms (quedan ${retriesLeft}).`);
        await delay(API_RETRY_DELAY_MS);
        return fetchWithRetry(url, retriesLeft - 1);
    }

    throw new Error(`Error HTTP ${response.status} al consultar ${url}`);
}


/* =====================================================
   CATÁLOGO (a implementar)
===================================================== */

/**
 * Devuelve el catálogo de series como un array de objetos Show.
 *
 * Si el catálogo ya está en localStorage (STORAGE_KEYS.catalog), lo lee de
 * ahí sin hacer ninguna petición. Si no, lo pide a la API
 * (/shows?page=CATALOG_PAGE), se queda con CATALOG_SIZE series, las
 * convierte con Show.fromApi y lo guarda en localStorage.
 *
 * @returns {Promise<Show[]>}
 */
async function loadCatalog() {
    //...
}


/* =====================================================
   EPISODIOS (a implementar)
===================================================== */

/**
 * Devuelve los episodios de una serie, ya adaptados al formato de la clase
 * Show ({ season, number, name, airdate, summary, runtime }).
 *
 * Si están guardados en localStorage (STORAGE_KEYS.episodes) y no hay que
 * actualizarlos, los devuelve sin hacer ninguna petición. Hay que volver a
 * pedirlos a la API si la serie está en emisión (Running) y los datos
 * guardados tienen más de EPISODES_MAX_AGE_HOURS horas.
 *
 * Recordad: guardad solo los episodios de las series que sigue algún usuario.
 *
 * @param {Show} show
 * @returns {Promise<Object[]>}
 */
async function loadEpisodes(show) {
    //...
}

/* Añadid las funciones que consideréis necesarias
   (por ejemplo, para leer y escribir la caché en localStorage) */
