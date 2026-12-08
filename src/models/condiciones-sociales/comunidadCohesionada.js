// Representa una estabilidad de 70 a 100 y permite negociar con una relación desde 25.
import { CondicionSocial } from "./condicionSocial.js";

export class ComunidadCohesionada extends CondicionSocial {
  constructor() {
    super("Cohesionada");
  }

  obtenerUmbralNegociacion() {
    return 25;
  }
}