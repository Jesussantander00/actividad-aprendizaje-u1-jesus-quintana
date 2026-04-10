// Definición e inicialización de 3 registros (como Records/Structs) [cite: 83-85]
const partidosRecord = [
    { nombre: "Unión Social", presidente: "Juan Pérez", promedioVotos: 4.5 },
    { nombre: "Cambio Real", presidente: "Marta Gómez", promedioVotos: 3.8 },
    { nombre: "EcoVerde", presidente: "Andrés Q.", promedioVotos: 4.2 }
];

console.log("--- EJECUCIÓN JS (RECORDS) ---");
// Recorrido del arreglo mostrando los datos [cite: 86-87]
partidosRecord.forEach(p => {
    console.log(`Record -> Partido: ${p.nombre}, Promedio: ${p.promedioVotos}`);
});

// Modificación directa (típica de Struct/Record) [cite: 88-89]
partidosRecord[1].promedioVotos = 4.0;
console.log(`Promedio actualizado de ${partidosRecord[1].nombre}: ${partidosRecord[1].promedioVotos}`);