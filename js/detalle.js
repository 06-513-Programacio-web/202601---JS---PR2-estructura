/**
 * detalle.js — Página de detalle de una serie
 * Información de la serie, episodios, control del progreso y modo anti-spoiler.
 */

let currentUser;   // Objeto User con la sesión iniciada
let show;          // Serie que se muestra (objeto Show)

document.addEventListener('DOMContentLoaded', async () => {

    // Comprobamos la sesión y cargamos el usuario
    //...

    // Leemos el id de la serie de la URL (detalle.html?id=82)
    // Pista: URLSearchParams
    //...

    // Buscamos la serie en el catálogo y cargamos sus episodios
    // (desde localStorage o desde la API), mostrando el indicador de carga
    //...

    // Mostramos la información de la serie
    //...

    // Mostramos los episodios agrupados por temporada. El modo anti-spoiler
    // se calcula a partir del progreso guardado cada vez que se abre la página.
    // Si el usuario sigue la serie, cada episodio emitido que no ha visto
    // tendrá un botón "Visto hasta aquí" (markWatchedUpTo).
    //...

    // Si el siguiente episodio todavía no se ha emitido, desactivamos
    // "Marcar como visto" y mostramos su cuenta atrás (#nextEpisodeCountdown)
    //...

    // Botones: seguir / dejar de seguir (#followButton), marcar como visto
    // (#markWatchedBtn), reiniciar el progreso (#resetProgressBtn) y
    // volver (#backButton) manteniendo los filtros del índice
    //...
});

/* Añadid las funciones que consideréis necesarias */
