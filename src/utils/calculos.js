// Calcula capacidad como estabilidad × 0,5 + relación × 0,3 + 20 y compara capacidad con dificultad.
/**
 * @param {number} estabilidad
 * @param {number} relacion
 * @returns {number}
 */
export function calcularCapacidad(estabilidad, relacion) {
    return (estabilidad * 0.5) + (relacion * 0.3) + 20;
}

/**
 * @param {number} capacidad
 * @param {number} dificultad
 * @returns {boolean}
 */
export function calcularExito(capacidad, dificultad) {
    return capacidad >= dificultad;
}