// Registra las decisiones de cada turno, los turnos sin alternativa posible y los resultados de las misiones.
import { RegistroHistorial } from "./registrohistorial.js";

export class Historial {
    constructor() {
        this.registros = [];
    }

    registrarAcontecimiento(turno, titulo, opcion, modificaciones) {
        this.registros.push(new RegistroHistorial(
            "Acontecimiento",
            `Turno ${turno}: ${titulo}. Decisión: ${opcion}.`,
            modificaciones
        ));
    }

    registrarTurnoSinDecision(turno, titulo) {
        this.registros.push(new RegistroHistorial(
            "Turno",
            `Turno ${turno}: ${titulo}. No hubo una alternativa válida.`
        ));
    }

    registrarMision(resultado) {
        const resumen = resultado.obtenerResumen();
        let estado = "fallida";

        if (resumen.exitosa) {
            estado = "exitosa";
        }

        this.registros.push(new RegistroHistorial(
            "Misión",
            `Misión ${resumen.tipo} ${estado} con estrategia ${resumen.estrategia}.`,
            resumen
        ));
    }

    obtener() {
        return this.registros.slice();
    }
}