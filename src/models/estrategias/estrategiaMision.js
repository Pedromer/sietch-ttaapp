// Aplica los modificadores de capacidad y dificultad y los multiplicadores de recompensas y penalizaciones de una estrategia.
export class EstrategiaMision {
    constructor(
        nombre,
        modificadorCapacidad,
        modificadorDificultad,
        multiplicadorRecompensa,
        multiplicadorPenalizacion
    ) {
        this.nombre = nombre;
        this.modificadorCapacidad = modificadorCapacidad;
        this.modificadorDificultad = modificadorDificultad;
        this.multiplicadorRecompensa = multiplicadorRecompensa;
        this.multiplicadorPenalizacion = multiplicadorPenalizacion;
    }

    /**
     * @param {number} capacidad
     * @returns {number}
     */
    aplicarCapacidad(capacidad) {
        return capacidad + this.modificadorCapacidad;
    }

    /**
     * @param {number} dificultad
     * @returns {number}
     */
    aplicarDificultad(dificultad) {
        return dificultad + this.modificadorDificultad;
    }

    /**
     * @param {number} capacidadBase
     * @param {number} dificultadBase
     * @returns {Object}
     */
    evaluar(capacidadBase, dificultadBase) {
        const capacidad = this.aplicarCapacidad(capacidadBase);
        const dificultad = this.aplicarDificultad(dificultadBase);

        return {
            capacidad: capacidad,
            dificultad: dificultad,
            exitosa: capacidad >= dificultad
        };
    }

    /**
     * @param {number} valor
     * @returns {number}
     */
    aplicarRecompensa(valor) {
        return Math.round(valor * this.multiplicadorRecompensa);
    }

    /**
     * @param {number} valor
     * @returns {number}
     */
    aplicarPenalizacion(valor) {
        return Math.round(valor * this.multiplicadorPenalizacion);
    }
}