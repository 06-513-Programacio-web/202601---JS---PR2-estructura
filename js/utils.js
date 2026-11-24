/**
 * utils.js — Funciones de utilidad
 *
 * Incluye las funciones de la PRA1 que se reutilizan (podéis copiar las
 * vuestras y adaptarlas) y las funciones nuevas de la PRA2.
 */

/* =====================================================
   FUNCIONES DE LA PRA1
===================================================== */

/**
 * Busca recursivamente un episodio por temporada y número.
 *
 * @param {Object[]} episodes
 * @param {number}   season
 * @param {number}   number
 * @returns {Object|null}
 */
function findEpisodeByNumber(episodes, season, number) {
    //...
}

/**
 * Días naturales que faltan desde `today` hasta `isoDate` (aaaa-mm-dd).
 * Negativo si la fecha ya ha pasado; null si la fecha no es válida.
 *
 * @param {string} isoDate
 * @param {Date}   [today=new Date()]
 * @returns {number|null}
 */
function daysUntil(isoDate, today = new Date()) {
    //...
}

/**
 * Siguiente episodio pendiente de una serie según el progreso del usuario,
 * o null si no quedan episodios pendientes.
 *
 * @param {Show}     show
 * @param {Progress} progress
 * @returns {Object|null}
 */
function getNextPendingEpisode(show, progress) {
    //...
}


/* =====================================================
   FUNCIONES NUEVAS DE LA PRA2
===================================================== */

/**
 * true si el episodio ya se ha emitido (hoy o antes). Un episodio sin fecha
 * se considera no emitido.
 *
 * @param {Object} episode
 * @param {Date}   [today=new Date()]
 * @returns {boolean}
 */
function isEpisodeAired(episode, today = new Date()) {
    //...
}

/**
 * Convierte un texto HTML (como el summary de la API) en texto plano.
 * Pista: DOMParser y textContent.
 *
 * @param {string|null} html
 * @returns {string}
 */
function stripHtml(html) {
    //...
}

/**
 * Texto de la cuenta atrás a partir de los días que devuelve daysUntil:
 * "Hoy", "Mañana", "En X días", "Ya emitido" o "Fecha por confirmar" (null).
 *
 * @param {number|null} days
 * @returns {string}
 */
function formatRelative(days) {
    //...
}

/**
 * Devuelve un array nuevo con los pares { show, progress } de la lista,
 * ordenados por la fecha de emisión de su próximo episodio pendiente
 * (de la más antigua a la más reciente). Las series sin episodio pendiente,
 * o cuyo próximo episodio no tiene fecha, van al final.
 *
 * @param {ShowList} showList
 * @param {Date}     [today=new Date()]
 * @returns {Object[]}
 */
function sortByNextAiring(showList, today = new Date()) {
    //...
}

/* Añadid las funciones que consideréis necesarias */
