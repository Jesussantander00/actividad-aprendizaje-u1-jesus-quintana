// Definición e inicialización (como Record/Struct) [cite: 83-85]
const partidosRecord = [
    { nombre: "Unión Social", presidente: "Juan Pérez", promedioVotos: 4.5 },
    { nombre: "Cambio Real", presidente: "Marta Gómez", promedioVotos: 3.8 },
    { nombre: "EcoVerde", presidente: "Andrés Q.", promedioVotos: 4.2 }
];

console.log("--- EJECUCIÓN JS (RECORDS) ---");
partidosRecord.forEach(p => {
    console.log(`Record -> Partido: ${p.nombre}, Promedio: ${p.promedioVotos}`);
}); [cite: 87]

partidosRecord[1].promedioVotos = 4.0; // Modificación directa [cite: 89]