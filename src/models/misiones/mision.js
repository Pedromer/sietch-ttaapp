// Comparte el flujo de las misiones: validar requisitos, cobrar el costo, calcular el resultado y aplicar éxito o fracaso.
import {
    calcularCapacidad,
    calcularExito
} from "../../utils/calculos.js";
import { ResultadoMision } from "../resultadoMision.js";

export class Mision {
    constructor(nombre, costo, dificultad) {
        this.nombre = nombre;
        this.costo = costo;
        this.dificultad = dificultad;
    }

    /**
     * Método plantilla: las subclases implementan los resultados.
     * @returns {ResultadoMision | null}
     */
    ejecutar(sietch, actores, estrategia, actorSeleccionado = null) {
        const actor = this.obtenerActor(actores, actorSeleccionado);

        if (!this.puedeIniciarse(sietch, actor)) {
            return null;
        }

        this.cobrarCosto(sietch);

        const capacidadBase = calcularCapacidad(
            sietch.estabilidad,
            actor.relacion.valor
        );

        const capacidad = estrategia.aplicarCapacidad(capacidadBase);
        const dificultad = estrategia.aplicarDificultad(this.dificultad);
        const exitosa = calcularExito(capacidad, dificultad);

        let modificaciones;

        if (exitosa) {
            modificaciones = this.aplicarExito(sietch, actor, estrategia);
        } else {
            modificaciones = this.aplicarFracaso(sietch, actor, estrategia);
        }

        return new ResultadoMision({
            tipo: this.nombre,
            actor: actor,
            estrategia: estrategia,
            capacidad: capacidad,
            dificultad: dificultad,
            exitosa: exitosa,
            modificaciones: modificaciones
        });
    }

    puedeIniciarse(sietch, actor) {
        if (!actor) {
            return false;
        }

        return sietch.tieneRecursosSuficientes(this.costo)
            && this.validarCondicionAdicional(sietch, actor)
            && sietch.condicionSocial.puedeEjecutarMision(this);
    }

    cobrarCosto(sietch) {
        const costo = {};

        Object.entries(this.costo).forEach(([recurso, cantidad]) => {
            costo[recurso] = -cantidad;
        });

        sietch.modificarRecursos(costo);
    }

    obtenerActor(actores, actorSeleccionado) {
        return actorSeleccionado;
    }

    validarCondicionAdicional() {
        return true;
    }

    calcularPenalizacion(sietch, estrategia, valor) {
        const penalizacion = estrategia.aplicarPenalizacion(valor);
        const multiplicador =
            sietch.condicionSocial.obtenerMultiplicadorPenalizacion();

        return Math.round(penalizacion * multiplicador);
    }

    aplicarExito() {
        throw new Error("Debe implementarse en la subclase");
    }

    aplicarFracaso() {
        throw new Error("Debe implementarse en la subclase");
    }
}