/**
 * menu.js — Menú de navegación y control de la sesión
 *
 * Se incluye en todas las páginas que requieren haber iniciado sesión
 * (series, mis series y detalle).
 */

/**
 * Comprueba si hay una sesión iniciada (STORAGE_KEYS.session).
 * Si no la hay, redirige a la página de login (index.html).
 */
function requireLogin() {
    //...
}

/**
 * Muestra el menú (quitando el atributo hidden de #mainMenu) y lo actualiza
 * con los datos del usuario: su nombre (#userName) y el número de series
 * que sigue (#followingCount).
 *
 * Hay que llamarla también cada vez que el usuario sigue o deja de seguir
 * una serie, para que el contador se actualice.
 */
function updateMenu() {
    //...
}

/**
 * Cierra la sesión y redirige a la página de login.
 * La lista y el progreso del usuario deben mantenerse.
 */
function logout() {
    //...
}

/* Añadid las funciones que consideréis necesarias */


/* =====================================================
   DESPLEGABLE DEL USUARIO (facilitado)
   Se abre y se cierra con un clic, en lugar de al pasar el ratón,
   para que funcione también en pantallas táctiles.
===================================================== */
document.addEventListener('DOMContentLoaded', () => {
    const userMenuButton = document.getElementById('userMenuButton');
    const userMenu = document.getElementById('userMenu');

    userMenuButton.addEventListener('click', (event) => {
        event.preventDefault();
        // Evitamos que el clic llegue al document y cierre el menú enseguida.
        event.stopPropagation();
        userMenu.classList.toggle('open');
    });

    // Un clic en cualquier otro punto de la página cierra el desplegable.
    document.addEventListener('click', () => userMenu.classList.remove('open'));

    document.getElementById('logoutButton').addEventListener('click', (event) => {
        event.preventDefault();
        logout();
    });
});
