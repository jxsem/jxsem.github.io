// 1. CONFIGURACIÓN DEL VIGILANTE (OPTIONS)
// Define las reglas bajo las cuales se disparará la animación.
let options = {
    // root: null indica que el área de vigilancia (viewport) es toda la ventana del navegador.
    // (Si quisiéramos vigilar un contenedor con scroll interno, pondríamos ese elemento aquí).
    root: null,

    // threshold: 0.5 significa que el aviso salta cuando al menos el 50% de la tarjeta
    // sea visible dentro de la ventana.
    threshold: 0.5
};

// 2. FUNCIÓN DE RESPUESTA (CALLBACK)
// Este bloque NO se ejecuta al cargar la página; se dispara automáticamente cada vez
// que uno o varios elementos vigilados cruzan el umbral (50%) definido arriba.
const callback = (entries, observer) => {
    // 'entries' es una lista de informes (IntersectionObserverEntry), no los <li> directamente.
    // Recorremos solo los informes de los elementos cuyo estado acaba de cambiar.
    entries.forEach((entry) => {
        
        // Comprobamos si el elemento está ENTRANDO en la zona visible (true) y no saliendo (false).
        if (entry.isIntersecting) {
            // 'entry.target' apunta al elemento HTML exacto (el <li>) que disparó el aviso.
            let element = entry.target;

            // Añadimos la clase CSS que cambia opacity a 1 y translateY a 0, iniciando la transición.
            element.classList.add('is-visible');

            // Dejamos de vigilar esta tarjeta para que la animación ocurra una sola vez
            // y el navegador libere recursos.
            observer.unobserve(element);
        }
    });
};

// 3. CREACIÓN DEL OBSERVADOR
// Instanciamos el vigilante pasándole qué debe hacer (callback) y bajo qué reglas (options).
// En este punto el vigilante ya existe, pero todavía no está mirando ningún elemento.
let observer = new IntersectionObserver(callback, options);

// 4. ACTIVACIÓN DE LA VIGILANCIA (ESTO SE EJECUTA AL CARGAR LA PÁGINA)
// Seleccionamos todas las tarjetas <li> del timeline (devuelve una NodeList).
const items = document.querySelectorAll('.timeline li');

// Recorremos cada tarjeta individual y la damos de alta en el observador.
// A partir de aquí, el vigilante espera en silencio a que hagas scroll.
items.forEach((item) => {
    observer.observe(item);
});