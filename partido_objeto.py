class PartidoPolitico:
    def __init__(self, nombre, presidente, promedioVotos):
        self.nombre = nombre
        self.presidente = presidente
        self.promedioVotos = promedioVotos

    # Método para mostrar información (Punto 4 de la actividad)
    def mostrarInfo(self):
        print(f"Objeto -> Partido: {self.nombre} | Presidente: {self.presidente} | Promedio: {self.promedioVotos}")

    # Método para modificar el promedio (Punto 4 de la actividad)
    def setPromedio(self, nuevo_promedio):
        self.promedioVotos = nuevo_promedio

# Inicialización: 3 Instancias en una lista
partidos = [
    PartidoPolitico("Unión Social", "Juan Pérez", 4.5),
    PartidoPolitico("Cambio Real", "Marta Gómez", 3.8),
    PartidoPolitico("EcoVerde", "Andrés Q.", 4.2)
]

print("--- EJECUCIÓN PYTHON (OBJETOS) ---")
# Recorrido de los objetos
for p in partidos:
    p.mostrarInfo()

# Modificación del promedio usando el método setPromedio
partidos[0].setPromedio(4.9)
print(f"Dato modificado: {partidos[0].nombre} ahora tiene promedio de {partidos[0].promedioVotos}")