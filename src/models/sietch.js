// Inicia población 120, agua 100, alimentos 80, especia 30, influencia 40 y estabilidad 70; limita sus valores, consume 5 de agua y 4 de alimentos y actualiza la condición social.
import {
    ComunidadCohesionada,
    ComunidadTensionada,
    ComunidadEnCrisis,
    Rebelion
} from "./condiciones-sociales/index.js";

/**
 * @typedef {"agua" | "alimentos" | "especia"} Recurso
 */

export class Sietch {
    constructor() {
        this.poblacion = 120;
        this.agua = 100;
        this.alimentos = 80;
        this.especia = 30;
        this.influenciaPolitica = 40;
        this.estabilidad = 70;
        this.condicionSocial = new ComunidadCohesionada();
    }

    /**
     * @returns {string[]}
     */
    consumirRecursos() {
        return [
            this.consumirRecurso("agua", 5),
            this.consumirRecurso("alimentos", 4)
        ];
    }

    /**
     * @param {Recurso} recurso
     * @param {number} cantidad
     * @returns {string}
     */
    consumirRecurso(recurso, cantidad) {
        if (!["agua", "alimentos", "especia"].includes(recurso)) {
            throw new Error(`Recurso desconocido: ${recurso}`);
        }

        if (cantidad < 0) {
            throw new Error("La cantidad no puede ser negativa.");
        }

        const disponible = this[recurso];

        if (disponible >= cantidad) {
            this[recurso] -= cantidad;
            return `Se consumieron ${cantidad} unidades de ${recurso}.`;
        }

        this[recurso] = 0;
        this.modificarIndicadores({ estabilidad: -10 });

        return `Faltó ${recurso}. La estabilidad disminuyó 10 puntos.`;
    }

    /**
     * @param {Object} cambios
     * @returns {void}
     */
    modificarRecursos(cambios) {
        for (const [recurso, cambio] of Object.entries(cambios)) {
            if (!["agua", "alimentos", "especia"].includes(recurso)) {
                throw new Error(`Recurso desconocido: ${recurso}`);
            }

            this[recurso] = Math.max(0, this[recurso] + cambio);
        }
    }

    /**
     * @param {Object} cambios
     * @returns {void}
     */
    modificarIndicadores(cambios) {
        if (cambios.poblacion !== undefined) {
            this.poblacion = Math.max(
                0,
                this.poblacion + cambios.poblacion
            );
        }

        if (cambios.influenciaPolitica !== undefined) {
            this.influenciaPolitica = Math.min(
                100,
                Math.max(0, this.influenciaPolitica + cambios.influenciaPolitica)
            );
        }

        if (cambios.estabilidad !== undefined) {
            this.estabilidad = Math.min(
                100,
                Math.max(0, this.estabilidad + cambios.estabilidad)
            );

            this.actualizarCondicionSocial();
        }
    }

    /**
     * @param {Object} costo
     * @returns {boolean}
     */
    tieneRecursosSuficientes(costo) {
        return Object.entries(costo).every(([recurso, cantidad]) =>
            this[recurso] >= cantidad
        );
    }

    /**
     * Actualiza el estado social según la estabilidad.
     * @returns {void}
     */
    actualizarCondicionSocial() {
        if (this.estabilidad === 0) {
            this.condicionSocial = new Rebelion();
        } else if (this.estabilidad < 40) {
            this.condicionSocial = new ComunidadEnCrisis();
        } else if (this.estabilidad < 70) {
            this.condicionSocial = new ComunidadTensionada();
        } else {
            this.condicionSocial = new ComunidadCohesionada();
        }
    }

    /**
     * @returns {Object}
     */
    obtenerEstado() {
        return {
            poblacion: this.poblacion,
            agua: this.agua,
            alimentos: this.alimentos,
            especia: this.especia,
            influenciaPolitica: this.influenciaPolitica,
            estabilidad: this.estabilidad,
            condicionSocial: this.condicionSocial.nombre
        };
    }
}