// Representa uno de los 10 acontecimientos ordenados por turno, cada uno con alternativas que pueden quedar pendientes si faltan recursos.
import { AlternativaDecision } from "./alternativaDecision.js";

export class Acontecimiento {
    constructor(datos) {
        this.numeroTurno = datos.turno;
        this.titulo = datos.titulo;
        this.descripcion = datos.descripcion;

        this.alternativas = Object.entries(datos.opciones).map(
            ([clave, opcion]) =>
                new AlternativaDecision(
                    clave,
                    opcion.texto,
                    opcion.efectos
                )
        );
    }

    /**
     * @param {string} clave
     * @param {import("./sietch.js").Sietch} sietch
     * @returns {boolean}
     */
    puedeEjecutarAlternativa(clave, sietch) {
        const alternativa = this.alternativas.find(
            actual => actual.clave === clave
        );

        if (!alternativa) {
            return false;
        }

        return alternativa.puedeEjecutarse(sietch);
    }

    /**
     * @param {import("./sietch.js").Sietch} sietch
     * @returns {boolean}
     */
    tieneAlternativaValida(sietch) {
        return this.alternativas.some(
            alternativa => alternativa.puedeEjecutarse(sietch)
        );
    }

    /**
     * @param {string} clave
     * @param {import("./sietch.js").Sietch} sietch
     * @param {import("./actores/actorPolitico.js").ActorPolitico[]} actores
     * @returns {boolean}
     */
    aplicarAlternativa(clave, sietch, actores) {
        const alternativa = this.alternativas.find(
            actual => actual.clave === clave
        );

        if (!alternativa) {
            return false;
        }

        return alternativa.aplicar(sietch, actores);
    }
}