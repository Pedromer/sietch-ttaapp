// Negociación cuesta 5 de especia y exige el umbral de relación del estado social; el éxito suma 15 de relación y 10 de influencia, y el fracaso resta 10 de relación.
import { Mision } from "./mision.js";

export class MisionNegociacion extends Mision {
    constructor() {
        super("Negociación", { especia: 5 }, 40);
    }

    validarCondicionAdicional(sietch, actor) {
        return actor.relacion.valor
            >= sietch.condicionSocial.obtenerUmbralNegociacion();
    }

    aplicarExito(sietch, actor, estrategia) {
        const relacion = estrategia.aplicarRecompensa(15);
        const influencia = estrategia.aplicarRecompensa(10);

        actor.modificarRelacion(relacion);
        sietch.modificarIndicadores({ influenciaPolitica: influencia });

        return {
            relacion: relacion,
            influenciaPolitica: influencia
        };
    }

    aplicarFracaso(sietch, actor, estrategia) {
        const penalizacion = this.calcularPenalizacion(
            sietch,
            estrategia,
            10
        );

        actor.modificarRelacion(-penalizacion);

        return { relacion: -penalizacion };
    }
}