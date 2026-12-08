// Representa una estabilidad de 40 a 69, requiere relación 40 para negociar y multiplica penalizaciones por 1,25.
import { CondicionSocial } from "./condicionSocial.js";

export class ComunidadTensionada extends CondicionSocial {
  constructor() {
    super("Tensionada");
  }

  obtenerUmbralNegociacion() {
    return 40;
  }

  obtenerMultiplicadorPenalizacion() {
    return 1.25;
  }
}