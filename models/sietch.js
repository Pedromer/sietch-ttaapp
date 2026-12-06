import acontecimientos from "/acontecimientos.json" with { type: "json" };

/*1. Estado inicial de la comunidad
Al comenzar la simulación, el sietch tendrá los siguientes valores:
Recurso /
indicador

Valor inicial
Población 120
Agua 100
Alimentos 80
Especia 30
Influencia política 40
Estabilidad 70
Los recursos y los indicadores deberán mantenerse dentro de los siguientes rangos:
● Agua, alimentos y especia: valores iguales o superiores a 0.
● Influencia política y estabilidad: entre 0 y 100.
● Población: valor igual o superior a 0.
Al comienzo de cada turno, el sietch deberá consumir 5 unidades de agua y 4 de alimentos.
Si no dispone de la cantidad necesaria, consumirá lo disponible y su estabilidad disminuirá
10 puntos por cada recurso que no haya podido cubrir completamente. La población no se
modificará automáticamente por el déficit.
La simulación tendrá una duración máxima de 10 turnos. Cada turno deberá procesar un
acontecimiento político o social que requiera una decisión del consejo.
*/

class Sietch {
  constructor() {
    this.poblacion = 120;
    this.agua = 100;
    this.alimentos = 80;
    this.especia = 30;
    this.influenciaPolitica = 40;
    this.estabilidad = 70;
  }

  consumirRecursos() {
    const reglas = [
    { prop: "agua", cantidad: 5, penalizacionEstabilidad: 10 },
    { prop: "alimentos", cantidad: 4, penalizacionEstabilidad: 10 },
  ];
    for (const { prop, cantidad, penalizacionEstabilidad } of reglas) {
        this.aplicarConsumo(prop, cantidad, penalizacionEstabilidad);
    }
  }

  aplicarConsumo(prop, cantidad, penalizacionEstabilidad) {
    if (this[prop] >= cantidad) {
      this[prop] -= cantidad;
    } else {
      this[prop] = 0;
      this.estabilidad -= penalizacionEstabilidad;
    }
  }


