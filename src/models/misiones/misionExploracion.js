// Exploración cuesta 5 de agua y requiere relación con el Imperio de al menos -50; su éxito da 10 de especia y 5 de influencia, y su fracaso quita 10 de estabilidad.
import { Mision } from "./mision.js";

export class MisionExploracion extends Mision {
    constructor() {
        super("Exploración", { agua: 5 }, 50);
    }

    obtenerActor(actores) {
        return actores.find(actor => actor.id === "imperio");
    }

    validarCondicionAdicional(sietch, actor) {
        return actor.relacion.valor >= -50;
    }

    aplicarExito(sietch, actor, estrategia) {
        const especia = estrategia.aplicarRecompensa(10);
        const influencia = estrategia.aplicarRecompensa(5);

        sietch.modificarRecursos({ especia: especia });
        sietch.modificarIndicadores({ influenciaPolitica: influencia });

        return {
            especia: especia,
            influenciaPolitica: influencia
        };
    }

    aplicarFracaso(sietch, actor, estrategia) {
        const penalizacion = this.calcularPenalizacion(
            sietch,
            estrategia,
            10
        );

        sietch.modificarIndicadores({ estabilidad: -penalizacion });

        return { estabilidad: -penalizacion };
    }
}