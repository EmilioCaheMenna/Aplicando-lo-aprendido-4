// Función pura: filtra las tareas por estado
export const filtrarPorEstado = (listaTareas, estado) => {
    if (estado === "A") return [...listaTareas];
    return listaTareas.filter(t => t.estado === estado);
};

// Función pura: obtiene los títulos de una lista de tareas
export const obtenerTitulos = (listaTareas) => listaTareas.map(t => t.titulo);

// Función pura: devuelve mensaje si lista vacía
export const mensajeSiVacio = (listaTareas) => 
    listaTareas.length === 0 ? "No hay tareas para mostrar." : null;

// Función pura: obtener tarea por índice
export const tareaPorIndice = (listaTareas, indice) => listaTareas[indice] || null;

// funcion pura - 
export const formatearListaTitulos = (listaTareas) => {
    // Usamos .map(), que es una función pura y funcional (evita bucles)
    return listaTareas.map((tarea, i) => `[${i + 1}] ${tarea.titulo}`);
};
