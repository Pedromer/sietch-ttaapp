// Define las reglas por defecto para habilitar misiones, negociar y calcular penalizaciones según la condición social.
/**
 * Estado social base del sietch.
 */
export class CondicionSocial {
  constructor(nombre) {
    this.nombre = nombre;
  }

  /**
   * Indica si el estado permite ejecutar la misión.
   * Las subclases pueden redefinir este comportamiento.
   * @param {import("../misiones/misiones.js").Mision} mision
   * @returns {boolean}
   */
  puedeEjecutarMision(mision) {
    return true;
  }

  /**
   * Devuelve el mínimo de relación requerido para negociar.
   * @returns {number}
   */
  obtenerUmbralNegociacion() {
    return 30;
  }

  /**
   * Multiplicador sugerido para penalizaciones por fallos.
   * @returns {number}
   */
  obtenerMultiplicadorPenalizacion() {
    return 1;
  }
}