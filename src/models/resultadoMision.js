// Guarda el tipo de misión, el actor, la estrategia, la dificultad, el resultado y los cambios producidos.
export class ResultadoMision {
    constructor(datos) {
        this.tipo = datos.tipo;
        this.actor = datos.actor
            ? datos.actor.nombre
            : "No aplica";
        this.estrategia = datos.estrategia.nombre;
        this.capacidad = datos.capacidad;
        this.dificultad = datos.dificultad;
        this.exitosa = datos.exitosa;
        this.modificaciones = datos.modificaciones;
    }

    /**
     * @returns {Object}
     */
    obtenerResumen() {
        return {
            tipo: this.tipo,
            actor: this.actor,
            estrategia: this.estrategia,
            capacidad: this.capacidad,
            dificultad: this.dificultad,
            exitosa: this.exitosa,
            modificaciones: { ...this.modificaciones }
        };
    }
}