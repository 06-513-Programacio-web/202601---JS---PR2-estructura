/**
 * registro.js — Formulario de registro
 *
 * Todas las validaciones se hacen con JavaScript: no se admiten las
 * validaciones de HTML (required, pattern, minlength…).
 * Cada campo tiene un elemento #<campo>Error donde podéis mostrar su error.
 */

/* Añadid las funciones que consideréis necesarias */

document.addEventListener('DOMContentLoaded', () => {

    // Generamos las opciones del desplegable de poblaciones (#city)
    // a partir del array `cities` de datos.js
    //...

    // Al elegir una población, rellenamos su código postal (#postalCode)
    //...

    // Al escribir un código postal, comprobamos que existe una población
    // con ese código y la seleccionamos
    //...

    // Al escribir "@" en el email, lo completamos con "@uoc.edu"
    //...

    // Botón "Guardar" (#saveButton): validamos todos los campos. Si son
    // correctos, guardamos el usuario en localStorage y volvemos al login.
    //...

    // Botón "Volver al login" (#backToLoginButton)
    //...
});
