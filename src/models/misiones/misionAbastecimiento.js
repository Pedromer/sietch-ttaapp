// Abastecimiento cuesta 5 de especia y requiere relación con Harkonnen de al menos -50; su éxito da 15 de agua y alimentos, y su fracaso quita 5 de influencia.
import { Mision } from "./mision.js";

export class MisionAbastecimiento extends Mision {
    constructor() {
        super("Abastecimiento", { especia: 5 }, 30);
    }

    obtenerActor(actores) {
        return actores.find(actor => actor.id === "harkonnen");
    }

    validarCondicionAdicional(sietch, actor) {
        return actor.relacion.valor >= -50;
    }

    aplicarExito(sietch, actor, estrategia) {
        const agua = estrategia.aplicarRecompensa(15);
        const alimentos = estrategia.aplicarRecompensa(15);

        sietch.modificarRecursos({
            agua: agua,
            alimentos: alimentos
        });

        return {
            agua: agua,
            alimentos: alimentos
        };
    }

    aplicarFracaso(sietch, actor, estrategia) {
        const penalizacion = this.calcularPenalizacion(
            sietch,
            estrategia,
            5
        );

        sietch.modificarIndicadores({
            influenciaPolitica: -penalizacion
        });

        return { influenciaPolitica: -penalizacion };
    }
}