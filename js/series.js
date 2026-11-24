/**
 * series.js — Índice de series
 * Carga del catálogo, filtros, ordenación, paginación y seguimiento.
 */

/* =====================================================
   Estado de la página
===================================================== */
let catalog = [];         // Todas las series del catálogo (objetos Show)
let filteredShows = [];   // Series que cumplen los filtros, ya ordenadas
let displayedCount = 0;   // Cuántas se muestran actualmente
let currentUser;          // Objeto User con la sesión iniciada

/* =====================================================
   Inicialización
===================================================== */
document.addEventListener('DOMContentLoaded', async () => {

    // Comprobamos la sesión y cargamos el usuario
    //...

    showLoader(true);
    try {
        // Cargamos el catálogo (desde localStorage o desde la API)
        //...
    } catch (error) {
        console.error('Error al cargar el catálogo:', error);
        // Informamos al usuario del error
        //...
    }
    showLoader(false);

    // Generamos las opciones de los filtros a partir del catálogo
    //...

    // Si venimos del detalle, restauramos los filtros y la ordenación
    //...

    // Aplicamos filtros y ordenación, y mostramos la primera página
    //...

    // Eventos de los filtros (#searchFilter, #genreFilter, #statusFilter,
    // #platformFilter, #clearFiltersBtn), de la ordenación (#sortSelect) y
    // del botón "Cargar más" (#loadMoreBtn). La búsqueda por título se
    // aplica mientras se escribe (evento 'input').
    //...
});

/* =====================================================
   Filtros y ordenación
===================================================== */

/* Añadid las funciones que consideréis necesarias */

/* =====================================================
   Tarjetas y paginación
===================================================== */

/* Añadid las funciones que consideréis necesarias */

/* =====================================================
   Seguimiento (seguir / dejar de seguir)
===================================================== */

/* Añadid las funciones que consideréis necesarias */

/* =====================================================
   Indicador de carga (facilitado)
===================================================== */
function showLoader(visible) {
    document.getElementById('loader').hidden = !visible;
}
