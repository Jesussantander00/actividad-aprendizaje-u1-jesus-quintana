// 1. Declaración e inicialización de registros (Punto 3 de la actividad)
const partidosRecord = [
    { nombre: "Unión Social", presidente: "Juan Pérez", promedioVotos: 4.5 },
    { nombre: "Cambio Real", presidente: "Marta Gómez", promedioVotos: 3.8 },
    { nombre: "EcoVerde", presidente: "Andrés Q.", promedioVotos: 4.2 }
];

console.log("--- EJECUCIÓN JS (RECORDS) ---");

// 2. Recorrido del arreglo para mostrar los datos
partidosRecord.forEach(p => {
    console.log(`Record -> Partido: ${p.nombre}, Promedio: ${p.promedioVotos}`);
});

// 3. Modificación directa del promedio (Característica de un Record)
partidosRecord[1].promedioVotos = 4.0;

console.log(`Promedio actualizado de ${partidosRecord[1].nombre}: ${partidosRecord[1].promedioVotos}`);