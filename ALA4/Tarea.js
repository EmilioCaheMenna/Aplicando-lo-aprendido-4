export const crearTarea = ({
    titulo, 
    descripcion, 
    estado, 
    dificultad, 
    fechaVencimiento, 
    fechaCreacion
}) => 
    // el objeto no se puede modificar
    Object.freeze({
        titulo, 
        descripcion: descripcion || "Sin descripción", 
        estado: (estado || "P").toUpperCase(), 
        dificultad: parseInt(dificultad || "1"), 
        fechaVencimiento: fechaVencimiento || "Sin fecha", 
        fechaCreacion
    });