export const nombresEstados = { "P": "Pendiente", "E": "En curso", "T": "Terminada", "C": "Cancelada" };

// pura - dificultad en estrellas
const mostrarDificultad = (dificultad) => {
    // Si dificultad es "" (que se convierte a 0), retorna al menos una estrella
    const num = parseInt(dificultad) || 1; 
    return "⭐".repeat(num);
};

// pura - muestra los detalles de la tarea
export const mostrarDetalles = (tarea) => {
    if (!tarea) {
        return "❌ Tarea no encontrada.";
    }

    const estadoLegible = nombresEstados[tarea.estado]; 
    const dificultadEstrellas = mostrarDificultad(tarea.dificultad);
    const descripcion = tarea.descripcion || "Sin descripción";
    const vencimiento = tarea.fechaVencimiento || "Sin fecha";
    
    return `
===== DETALLES DE LA TAREA =====
Título: ${tarea.titulo}
Descripción: ${descripcion}
Estado: ${estadoLegible}
Dificultad: ${dificultadEstrellas}
Fecha de vencimiento: ${vencimiento}
Fecha de creación: ${tarea.fechaCreacion}
================================
`;
};
