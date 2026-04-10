class PartidoPolitico:
    def __init__(self, nombre, presidente, promedioVotos):
        self.nombre = nombre
        self.presidente = presidente
        self.promedioVotos = promedioVotos

    def mostrarInfo(self):
        print(f"Objeto -> Partido: {self.nombre} | Presidente: {self.presidente} | Promedio: {self.promedioVotos}")

    def setPromedio(self, nuevo_promedio):
        self.promedioVotos = nuevo_promedio

# 3 Instancias en una lista [cite: 97]
partidos = [
    PartidoPolitico("Unión Social", "Juan Pérez", 4.5),
    PartidoPolitico("Cambio Real", "Marta Gómez", 3.8),
    PartidoPolitico("EcoVerde", "Andrés Q.", 4.2)
]

print("--- EJECUCIÓN PYTHON (OBJETOS) ---")
for p in partidos:
    p.mostrarInfo() [cite: 99]

partidos[0].setPromedio(4.9) [cite: 101]