/**
 * clases.js — Clases de la aplicación
 * Incluye: Show, Progress, ShowList y User
 *
 * Show, Progress y ShowList parten de las clases de la PRA1, con sus getters
 * y setters: podéis copiar vuestra implementación o la de la solución
 * oficial de la PRA1 y añadir lo que se pide en la PRA2.
 *
 * Recordad: al guardar un objeto en localStorage con JSON.stringify y
 * recuperarlo con JSON.parse, se obtiene un objeto plano, sin métodos ni
 * getters, y los campos privados (#) no se guardan. Por eso cada clase tiene
 * un método toJSON() y un método estático fromJSON(data).
 */

/* =====================================================
   CLASE SHOW
   Una serie con sus datos de catálogo.
===================================================== */
class Show {

    /* Constructor, getters y setters (los de la PRA1) */


    /**
     * Crea un Show a partir de los datos de la API de TVmaze, adaptándolos
     * al formato de la clase (ver "Adaptación de los datos de la API" en
     * el enunciado).
     *
     * @param {Object}   data       - Serie tal como la devuelve la API.
     * @param {Object[]} [episodes] - Episodios tal como los devuelve la API.
     * @returns {Show}
     */
    static fromApi(data, episodes = []) {
        //...
    }

    /** Objeto plano con todos los datos que hay que guardar. */
    toJSON() {
        //...
    }

    /** Crea un Show a partir del objeto que devuelve toJSON(). */
    static fromJSON(data) {
        //...
    }

    /* Añadid las funciones que consideréis necesarias */
}


/* =====================================================
   CLASE PROGRESS
   Progreso de visionado de un usuario en una serie.
===================================================== */
class Progress {

    /* Constructor, advance, reset y getter hasStarted (los de la PRA1) */


    toJSON() {
        //...
    }

    static fromJSON(data) {
        //...
    }

    /* Añadid las funciones que consideréis necesarias */
}


/* =====================================================
   CLASE SHOWLIST
   Lista de series que sigue un usuario: pares { show, progress }.
===================================================== */
class ShowList {

    /* Constructor y métodos de la PRA1 (addShow, removeShow,
       resetProgress, markEpisodeWatched, getters entries y shows…).
       En la PRA2, markEpisodeWatched no debe permitir marcar como visto
       un episodio que todavía no se ha emitido. */


    /**
     * Marca como vistos todos los episodios hasta el indicado, incluido
     * (botón "Visto hasta aquí" del detalle).
     * Si la serie o el episodio no existen, si el episodio ya está visto o si
     * todavía no se ha emitido, muestra un aviso por consola y devuelve null.
     *
     * @param {number} showId
     * @param {number} season
     * @param {number} number
     * @param {Date}   [today=new Date()]
     * @returns {Object|null} El episodio marcado, o null.
     */
    markWatchedUpTo(showId, season, number, today = new Date()) {
        //...
    }


    /**
     * Objeto plano para guardar la lista. No incluye los datos de las series:
     * solo, para cada serie seguida, su id y su progreso.
     */
    toJSON() {
        //...
    }

    /**
     * Reconstruye la lista a partir del objeto que devuelve toJSON().
     *
     * @param {Object}   data
     * @param {Function} getShowById - Función que recibe un id y devuelve
     *                                 el objeto Show correspondiente.
     * @returns {ShowList}
     */
    static fromJSON(data, getShowById) {
        //...
    }

    /* Añadid las funciones que consideréis necesarias */
}


/* =====================================================
   CLASE USER
   Usuario registrado, con sus datos y su lista de seguimiento.
===================================================== */
class User {
    // Datos del formulario de registro: name, surname, address, city,
    // postalCode, email, username y password.
    // Lista de seguimiento: following (objeto ShowList).

    /* Constructor */


    toJSON() {
        //...
    }

    /**
     * @param {Object}   data
     * @param {Function} getShowById - Se pasa a ShowList.fromJSON.
     * @returns {User}
     */
    static fromJSON(data, getShowById) {
        //...
    }

    /* Añadid las funciones que consideréis necesarias
       (por ejemplo, para guardar el usuario en localStorage o recuperarlo) */
}
