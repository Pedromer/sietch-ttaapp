// Representa una estabilidad de 1 a 39, permite solo abastecimiento, requiere relación 50 para negociar y aumenta penalizaciones.
import { CondicionSocial } from "./condicionSocial.js";

export class ComunidadEnCrisis extends CondicionSocial {
  constructor() {
    super("En crisis");
  }

  puedeEjecutarMision(mision) {
    return mision.nombre === "Abastecimiento";
  }

  obtenerUmbralNegociacion() {
    return 50;
  }

  obtenerMultiplicadorPenalizacion() {
    return 1.5;
  }
}