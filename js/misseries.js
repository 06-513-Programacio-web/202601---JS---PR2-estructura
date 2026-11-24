/**
 * misseries.js — Página "Mis series"
 * Series que sigue el usuario, ordenadas por la fecha de su próximo
 * episodio pendiente, con cuenta atrás y actualización de los episodios
 * caducados.
 */

let currentUser;   // Objeto User con la sesión iniciada

document.addEventListener('DOMContentLoaded', async () => {

    // Comprobamos la sesión y cargamos el usuario
    //...

    // Volvemos a pedir los episodios de las series seguidas en emisión cuyos
    // datos guardados tengan más de EPISODES_MAX_AGE_HOURS horas, informando
    // del avance en #updateStatus
    //...

    // Mostramos la lista ordenada con sortByNextAiring
    //...
});

/**
 * Crea el elemento de una serie seguida: imagen, título, próximo episodio
 * pendiente, cuenta atrás (formatRelative) y botón "Dejar de seguir".
 * Al hacer clic en la serie se accede a su detalle.
 */
//...

/* Añadid las funciones que consideréis necesarias */
