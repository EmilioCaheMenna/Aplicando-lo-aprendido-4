import promptSync from "prompt-sync";
const prompt = promptSync();

import { filtrarPorEstado, mensajeSiVacio, tareaPorIndice, formatearListaTitulos } from "./verTareas.js";
import { agregarTarea } from "./agregarTarea.js"; // Lógica pura para crear nueva lista
import { buscarPorTitulo } from "./buscarTarea.js"; // Lógica pura para filtrar por título
import { mostrarDetalles } from "./detallesTarea.js"; // Lógica pura para formatear detalles
import { actualizarTarea } from "./editarTarea.js"; // Lógica pura para crear tarea actualizada

let listaTareas = [];
let opcionMenu = -1;

const instrucciones = () => {
    console.log("Ingrese una opcion:");
    console.log("[1] Ver tarea");
    console.log("[2] Buscar tarea");
    console.log("[3] Agregar tarea");
    console.log("[0] Salir");
}

while(opcionMenu !== 0) { // impuro
    instrucciones();
    opcionMenu = parseInt(prompt("Ingrese una opción: "));

    switch(opcionMenu) {
        case 1: // Ver tareas
            let opcionEstado = "";
            while(opcionEstado !== "V") {
                
                console.log("\nFiltrar por estado:");
                console.log("[P] Pendientes | [E] En curso | [T] Terminadas");
                console.log("[C] Canceladas | [A] Todas | [V] Volver");

                opcionEstado = prompt("Ingrese su elección: ").toUpperCase(); // Impuro 
                if(opcionEstado === "V") break;

                const tareasFiltradas = filtrarPorEstado(listaTareas, opcionEstado); // llama a una funcion pura
                const mensaje = mensajeSiVacio(tareasFiltradas); // llama a una funcion pura

                if(mensaje) {
                    console.log(mensaje);
                } else {
                    
                    // 1. mostrar titulos
                    const listaFormateada = formatearListaTitulos(tareasFiltradas); // llama a una funcion pura
                    listaFormateada.forEach(linea => {
                        console.log(linea); 
                    });

                    // 2. Seleccionar tarea para ver detalles
                    let numTarea = parseInt(prompt("Número de tarea para ver detalles (0 para volver): ")); // Impuro
                    
                    if(numTarea > 0 && numTarea <= tareasFiltradas.length) {
                        
                        // Encontrando la tarea original y su índice global
                        const tareaAEditar = tareaPorIndice(tareasFiltradas, numTarea - 1); // Pura: obtiene el objeto
                        const indexGlobal = listaTareas.indexOf(tareaAEditar); // Impura: obtiene el índice global

                        // Mostrar Detalles 
                        const detallesTexto = mostrarDetalles(tareaAEditar); // Pura: usa el nuevo nombre
                        console.log(detallesTexto); // Impuro

                        // Editar tarea
                        let eleccion = parseInt(prompt("\nDesea editarla? [1] Sí, [0] No: ")); // Impuro
                        
                        if(eleccion === 1) {
                            
                            // Recolección de nuevos datos (Impuro)
                            const nuevosDatos = {
                                titulo: prompt("Nuevo título: "),
                                descripcion: prompt("Nueva descripción: "),
                                estado: prompt("Nuevo estado ([P],[E],[T],[C]): "),
                                dificultad: prompt("Nueva dificultad [1,2,3]: "),
                                fechaVencimiento: prompt("Nueva fecha vencimiento: "),
                            };

                            // se actualiza la tarea (Puro)
                            const tareaActualizada = actualizarTarea(tareaAEditar, nuevosDatos);

                            listaTareas = [
                                ...listaTareas.slice(0, indexGlobal),    // Elementos antes del índice
                                tareaActualizada,                        // La nueva tarea inmutable
                                ...listaTareas.slice(indexGlobal + 1)    // Elementos después del índice
                            ];

                            console.log("\n✅ ¡Tarea actualizada!"); // Impuro
                        }
                    }
                }
            }
            break;

        case 2: // Buscar tarea (Impuro)
            let seguirBuscando = true;
            
            while(seguirBuscando) {
                
                console.log("\n===== BUSCAR TAREAS =====");
                const termino = prompt("Introduce el título de una tarea (o deje en blanco para volver): "); // Impuro

                if(termino === "") {
                    seguirBuscando = false;
                    break;
                }

                const tareasEncontradas = buscarPorTitulo(listaTareas, termino); // Pura

                if(tareasEncontradas.length === 0) {
                    console.log("No hay tareas relacionadas con la búsqueda."); // Impuro
                } else {
                    console.log("\nEstas son las tareas relacionadas:"); // Impuro
                    
                    // Mostrar lista de títulos
                    const listaFormateada = formatearListaTitulos(tareasEncontradas); // Pura (Devuelve un array de strings)
                    
                    // muestra la lista (Impuro)
                    listaFormateada.forEach(linea => {
                        console.log(linea); 
                    });

                    // Bucle anidado para ver detalles de la búsqueda (Impuro)
                    let numTarea = -1;
                    while(numTarea !== 0) {
                        numTarea = parseInt(prompt("\n¿Deseas ver los detalles de alguna?\nIntroduce el número (0 para volver): ")); // Impuro

                        if(numTarea === 0) {
                            break; 
                        } else if(numTarea > 0 && numTarea <= tareasEncontradas.length) {
                            
                            // Obtenemos el objeto y el índice real (Puro/Impuro)
                            const tareaAEditar = tareasEncontradas[numTarea - 1]; 
                            const indexGlobal = listaTareas.indexOf(tareaAEditar); // Necesario para la edición

                            // Usamos la función impura auxiliar para gestionar el I/O y edición
                            const tareaEditada = gestionarEdicion(tareaAEditar); // Impuro
                            
                            // Si se editó, actualizamos la lista global
                            if (tareaEditada !== tareaAEditar) {
                                 listaTareas = [
                                     ...listaTareas.slice(0, indexGlobal),
                                     tareaEditada,
                                     ...listaTareas.slice(indexGlobal + 1)
                                 ];
                                 numTarea = 0; // Reiniciamos el flujo
                                 console.log("\n✅ Tarea actualizada. Reiniciando búsqueda.");
                            }
                        } else {
                            console.log("Número inválido.");
                        }
                    }
                }
            }
            console.log("Volviendo al menú principal..."); // Impuro
            break;

        case 3: // Agregar tarea
            let titulo = "";
            let descripcion = "";
            let estadoNew = "";
            let dificultad = "";

            // 1. Validación de Título (Impuro)
            while (true) {
                titulo = prompt("1. Título (obligatorio, max 100): "); 
                if (titulo.length > 0 && titulo.length <= 100) break;
                console.log("❌ Error: El título es obligatorio (max 100 caracteres)."); 
            }

            // 2. Validación de Descripción (Impuro)
            while (true) {
                descripcion = prompt("2. Descripción (opcional, max 500): "); 
                if (descripcion.length <= 500) break;
                console.log("❌ Error: La descripción no debe exceder los 500 caracteres.");
            }

            // 3. Validación de Estado (impuro)
            const opcionesEstado = ['P', 'E', 'T', 'C', ''];
            while (true) {
                estadoNew = prompt("3. Estado ([P] Pendiente / [E] En curso / [T] Terminada / [C] Cancelada): ").toUpperCase();
                if (opcionesEstado.includes(estadoNew)) { 
                    break; // Válido (P, E, T, C, o "")
                } else {
                    console.log("❌ Opción inválida. Ingrese P, E, T, C o deje vacío (defecto 'P').");
                }
            }

            // 4. Validación de Dificultad (impuro)
            const opcionesDificultad = ['1', '2', '3', ''];
            while (true) {
                dificultad = prompt("4. Dificultad ([1] Fácil / [2] Media / [3] Difícil): ");
                if (opcionesDificultad.includes(dificultad)) {
                    break; // Válido (1, 2, 3, o "")
                } else {
                    console.log("❌ Opción inválida. Ingrese 1, 2, 3 o deje vacío (defecto '1').");
                }
            }

            // 5. Validación de Vencimiento (Impuro)
            let fechaVencimiento = "";
            const hoy = new Date();
            hoy.setHours(0, 0, 0, 0); // setea la hora para comparar solo fecha

            while (true) {
                fechaVencimiento = prompt("5. Fecha de vencimiento AAAA-MM-DD (opcional): ").trim();
                if (fechaVencimiento === "") {
                    break; 
                }
                const fechaIngresada = new Date(fechaVencimiento + "T00:00:00"); 

                if (isNaN(fechaIngresada.getTime())) { 
                    console.log("⚠️ Fecha inválida. Usa formato AAAA-MM-DD y revisa el día/mes.");
                // fecha ingresada menor a hoy
                } else if (fechaIngresada < hoy) {
                    console.log("⚠️ La fecha de vencimiento no puede ser anterior a hoy.");
                } else {
                    break;
                }
            }

            // fecha de creacion
            const fechaCreacion = new Date().toISOString().slice(0, 10);
            
            // se guarda la tarea 
            listaTareas = agregarTarea(listaTareas, {
                titulo, 
                descripcion, 
                estado: estadoNew,
                dificultad,
                fechaVencimiento, 
                fechaCreacion
            });

            console.log("✅ Tarea agregada.");
            break;

        case 0:
            console.log("Saliendo...");
            break;

        default:
            console.log("Opción inválida.");
    }
}

