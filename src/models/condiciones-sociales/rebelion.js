// Representa estabilidad cero, bloquea todas las misiones y aplica penalizaciones dobles.

import { CondicionSocial } from "./condicionSocial.js";

export class Rebelion extends CondicionSocial {
  constructor() {
    super("Rebelión");
  }

  puedeEjecutarMision() {
    return false;
  }

  obtenerMultiplicadorPenalizacion() {
    return 2;
  }
}

