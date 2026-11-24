/**
 * config.js — Configuración global de la aplicación
 *
 * Todos los valores configurables están aquí para no escribirlos
 * directamente en el resto del código. Si necesitáis más constantes,
 * añadidlas en este fichero.
 */

/* --- API de TVmaze --- */
const API_BASE = 'https://api.tvmaze.com';

/* --- Catálogo --- */
// Página del índice de la API (/shows?page=N) de la que se toma el catálogo.
// Cada página contiene unas 240 series.
const CATALOG_PAGE = 0;
// Número de series que se guardan en el catálogo.
const CATALOG_SIZE = 200;
// Series que se muestran de cada vez en el índice (botón "Cargar más").
const PAGE_SIZE = 24;

/* --- Peticiones a la API --- */
// Espera antes de reintentar una petición que ha recibido un error 429.
const API_RETRY_DELAY_MS = 5000;
// Número máximo de reintentos ante un error 429.
const API_MAX_RETRIES = 3;

/* --- Caché de episodios --- */
// Antigüedad máxima (en horas) de los episodios guardados de las series en
// emisión. Pasado este tiempo, se vuelven a pedir a la API.
const EPISODES_MAX_AGE_HOURS = 24;

/* --- Imagen por defecto para las series sin imagen --- */
const DEFAULT_IMAGE = '../img/no-image.svg';

/* --- Claves de localStorage --- */
const STORAGE_KEYS = {
    users: 'tvtrack_users',         // Usuarios registrados
    session: 'tvtrack_session',     // Usuario con la sesión iniciada
    catalog: 'tvtrack_catalog',     // Catálogo de series
    episodes: 'tvtrack_episodes',   // Episodios guardados de cada serie
};
