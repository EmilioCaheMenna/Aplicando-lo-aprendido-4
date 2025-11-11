export const buscarPorTitulo = (listaTareas, termino) => {
    // si no se pone nada, no se devuelve nada
    if (!termino || termino.trim() === "") return [];
    
    const terminoLowerCase = termino.trim().toLowerCase();
    
    // se filtran las tareas por la palabra dada
    return listaTareas.filter(tarea => 
        tarea.titulo.toLowerCase().includes(terminoLowerCase)
    );
};