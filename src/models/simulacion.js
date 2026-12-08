// Consume recursos al inicio de cada turno, procesa sus decisiones y termina tras 10 turnos o si la estabilidad llega a cero.
import { Acontecimiento } from "./acontecimiento.js";
import {
    Harkonnen,
    Atreides,
    Imperio,
    Fremen
} from "./actores/actorPolitico.js";
import { Historial } from "./historial.js";
import { Sietch } from "./sietch.js";

export class Simulacion {
    constructor(datosAcontecimientos) {
        this.maxTurnos = Math.min(10, datosAcontecimientos.length);
        this.turnoActual = 1;
        this.turnosCompletados = 0;
        this.finalizada = false;
        this.decisionResuelta = false;
        this.misionEjecutadaEnTurno = false;

        this.sietch = new Sietch();
        this.actores = [
            new Harkonnen(),
            new Atreides(),
            new Imperio(),
            new Fremen()
        ];
        this.acontecimientos = datosAcontecimientos
            .map(datos => new Acontecimiento(datos))
            .sort((a, b) => a.numeroTurno - b.numeroTurno);
        this.eventoActual = null;
        this.mensajesTurno = [];
        this.historial = new Historial();
        this.misionesRealizadas = 0;
        this.misionesExitosas = 0;

        this.iniciarTurno();
    }

    iniciarTurno() {
        this.eventoActual = this.obtenerAcontecimientoActual();

        if (!this.eventoActual) {
            this.finalizar();
            return null;
        }

        this.mensajesTurno = this.sietch.consumirRecursos();

        if (this.esRebelionInmediata()) {
            this.finalizar();
        }

        return this.eventoActual;
    }

    obtenerAcontecimientoActual() {
        return this.acontecimientos.find(
            acontecimiento =>
                acontecimiento.numeroTurno === this.turnoActual
        ) || null;
    }

    resolverDecision(claveOpcion) {
        if (
            this.finalizada
            || this.decisionResuelta
            || !this.eventoActual
            || !this.eventoActual.puedeEjecutarAlternativa(
                claveOpcion,
                this.sietch
            )
        ) {
            return false;
        }

        const alternativa = this.eventoActual.alternativas.find(
            actual => actual.clave === claveOpcion
        );
        const aplicada = this.eventoActual.aplicarAlternativa(
            claveOpcion,
            this.sietch,
            this.actores
        );

        if (!aplicada) {
            return false;
        }

        this.decisionResuelta = true;
        this.historial.registrarAcontecimiento(
            this.turnoActual,
            this.eventoActual.titulo,
            alternativa.descripcion,
            alternativa.efectos
        );

        if (this.esRebelionInmediata()) {
            this.turnosCompletados = this.turnoActual;
            this.finalizar();
        }

        return true;
    }

    finalizarTurno() {
        if (this.finalizada || !this.eventoActual) {
            return false;
        }

        const hayAlternativaValida =
            this.eventoActual.tieneAlternativaValida(this.sietch);

        if (!this.decisionResuelta && hayAlternativaValida) {
            return false;
        }

        if (!this.decisionResuelta) {
            this.historial.registrarTurnoSinDecision(
                this.turnoActual,
                this.eventoActual.titulo
            );
        }

        this.turnosCompletados = this.turnoActual;

        if (
            this.esRebelionInmediata()
            || this.turnosCompletados >= this.maxTurnos
        ) {
            this.finalizar();
            return true;
        }

        this.turnoActual += 1;
        this.decisionResuelta = false;
        this.misionEjecutadaEnTurno = false;
        this.iniciarTurno();

        return true;
    }

    finalizar() {
        this.finalizada = true;
    }

    esRebelionInmediata() {
        return this.sietch.estabilidad === 0;
    }

    evaluarCondicionesFinales() {
        if (this.esRebelionInmediata()) {
            return ["Rebelión"];
        }

        const resultados = [];
        const relacionFremen = this.actores.find(
            actor => actor.id === "fremen"
        ).relacion.valor;
        const bajoInfluenciaExterna = this.actores.some(
            actor =>
                ["harkonnen", "atreides", "imperio"].includes(actor.id)
                && actor.relacion.valor > 50
        );

        if (
            this.sietch.estabilidad >= 70
            && this.sietch.influenciaPolitica >= 60
            && relacionFremen > 30
        ) {
            resultados.push("Autonomía consolidada");
        }

        if (
            this.sietch.estabilidad >= 60
            && this.sietch.alimentos > 20
            && this.sietch.agua > 20
            && this.sietch.poblacion > 100
        ) {
            resultados.push("Comunidad próspera");
        }

        if (bajoInfluenciaExterna) {
            resultados.push("Sietch bajo influencia externa");
        }

        if (resultados.length === 0) {
            resultados.push("Comunidad debilitada");
        }

        return resultados;
    }

    generarInformeFinal() {
        return {
            turnosCompletados: this.turnosCompletados,
            estadoFinal: this.sietch.obtenerEstado(),
            relaciones: this.actores
                .map(actor => actor.obtenerResumen())
                .sort((a, b) => a.relacion - b.relacion),
            misionesRealizadas: this.misionesRealizadas,
            misionesExitosas: this.misionesExitosas,
            historial: this.historial.obtener(),
            resultados: this.evaluarCondicionesFinales()
        };
    }
}