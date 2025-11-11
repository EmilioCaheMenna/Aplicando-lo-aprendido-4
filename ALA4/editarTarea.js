export const actualizarTarea = (tareaOriginal, nuevosDatos) => {
    // 1. se copia la tarea original
    let tareaActualizada = { ...tareaOriginal };

    // 2. se modifica solo si los nuevos valores existen y son válidos
    if(nuevosDatos.titulo) tareaActualizada.titulo = nuevosDatos.titulo;
    if(nuevosDatos.descripcion) tareaActualizada.descripcion = nuevosDatos.descripcion;
    
    // validamos estado
    const nuevoEstado = nuevosDatos.estado ? nuevosDatos.estado.toUpperCase() : null;
    if(nuevoEstado && ["P","E","T","C"].includes(nuevoEstado)) {
        tareaActualizada.estado = nuevoEstado;
    }
    
    // validamos dificultad
    const nuevaDificultad = parseInt(nuevosDatos.dificultad);
    if(nuevaDificultad >= 1 && nuevaDificultad <= 3) {
        tareaActualizada.dificultad = nuevaDificultad;
    }
    
    if(nuevosDatos.fechaVencimiento) tareaActualizada.fechaVencimiento = nuevosDatos.fechaVencimiento;
    
    // 3. se devuelve la tarea editada
    return Object.freeze(tareaActualizada);
};