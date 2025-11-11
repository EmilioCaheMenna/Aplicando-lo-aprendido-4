import { crearTarea } from "./Tarea.js"; 

export const agregarTarea = (listaTareas, datosTarea) => {
    // crea el objeto tarea
    const nuevaTarea = crearTarea(datosTarea); 

    // Devuelve la tarea añadida 
    return [...listaTareas, nuevaTarea];
};