// Mantiene la relación entre -100 y 100; valores menores que -30 son hostiles y mayores que 30 son aliados.
import {
  EstadoHostil,
  EstadoNeutral,
  EstadoAliado
} from "./estadosRelacion.js";

export class Relacion {
  constructor(valorInicial = 0) {
    this.valor = 0;
    this.estado = new EstadoNeutral();
    this.modificar(valorInicial);
  }

  modificar(delta) {
    this.valor = Math.min(
      100,
      Math.max(-100, this.valor + delta)
    );

    this.actualizarEstado();
  }

  actualizarEstado() {
    const estados = [
      {
        corresponde: () => this.valor < -30,
        crear: () => new EstadoHostil()
      },
      {
        corresponde: () => this.valor > 30,
        crear: () => new EstadoAliado()
      },
      {
        corresponde: () => true,
        crear: () => new EstadoNeutral()
      }
    ];

    this.estado = estados
      .find((estado) => estado.corresponde())
      .crear();
  }

  get condicion() {
    return this.estado.nombre;
  }

  habilitaNegociacion() {
    return this.estado.habilitaNegociacion();
  }

  incrementaRiesgoExploracion() {
    return this.estado.incrementaRiesgoExploracion();
  }
}