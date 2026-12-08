// Impide elegir una alternativa si faltan recursos y aplica sus cambios de recursos, indicadores y relaciones políticas.
export class AlternativaDecision {
    constructor(clave, descripcion, efectos) {
        this.clave = clave;
        this.descripcion = descripcion;
        this.efectos = efectos;
    }

    /**
     * @param {import("./sietch.js").Sietch} sietch
     * @returns {boolean}
     */
    puedeEjecutarse(sietch) {
        const costos = Object.fromEntries(
            Object.entries(this.efectos.recursos)
                .filter(([recurso, cambio]) =>
                    recurso !== "poblacion" && cambio < 0
                )
                .map(([recurso, cambio]) => [recurso, -cambio])
        );

        return sietch.tieneRecursosSuficientes(costos);
    }

    /**
     * @param {import("./sietch.js").Sietch} sietch
     * @param {import("./actores/actorPolitico.js").ActorPolitico[]} actores
     * @returns {boolean}
     */
    aplicar(sietch, actores) {
        if (!this.puedeEjecutarse(sietch)) {
            return false;
        }

        const recursos = { ...this.efectos.recursos };
        const indicadores = { ...this.efectos.indicadores };

        if (recursos.poblacion !== undefined) {
            indicadores.poblacion = recursos.poblacion;
            delete recursos.poblacion;
        }

        if (indicadores.influencia !== undefined) {
            indicadores.influenciaPolitica = indicadores.influencia;
            delete indicadores.influencia;
        }

        sietch.modificarRecursos(recursos);
        sietch.modificarIndicadores(indicadores);

        Object.entries(this.efectos.relaciones).forEach(([idActor, cambio]) => {
            const actor = actores.find(actual => actual.id === idActor);

            if (!actor) {
                throw new Error(`No se encontró el actor ${idActor}.`);
            }

            actor.modificarRelacion(cambio);
        });

        return true;
    }
}