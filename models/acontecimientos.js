/*
2. Acontecimientos y decisiones

Los acontecimientos deberán aparecer en el siguiente orden, uno por turno. Cada uno
tendrá dos alternativas. La alternativa elegida aplicará exclusivamente las consecuencias
indicadas.

Si el sietch no dispone de los recursos necesarios para ejecutar una alternativa, esta no
podrá seleccionarse. El acontecimiento deberá permanecer pendiente hasta que se pueda
ejecutar una alternativa válida. Si ninguna alternativa puede ejecutarse, el turno finalizará
sin aplicar sus consecuencias.
*/

class acontecimientos {
  constructor() {
    this.acontecimientos = acontecimientos;
  }

  obtenerAcontecimiento(turno) {
    return this.acontecimientos[turno] ?? null;
  }
}

function obtenerRecursosNecesarios(opcion) {
  return opcion?.efectos?.recursos ?? {};
}

function puedeEjecutarOpcion(sietch, opcion) {
  const recursosNecesarios = obtenerRecursosNecesarios(opcion);
  for (const recurso in recursosNecesarios) {
    const delta = recursosNecesarios[recurso];
    if (delta < 0 && (sietch[recurso] ?? 0) < Math.abs(delta)) {
      return false;
    }
  }
  return true;
}

function aplicarEfectos(sietch, opcion) {
  if (!puedeEjecutarOpcion(sietch, opcion)) {
    return false;
  }

  const efectos = opcion?.efectos ?? {};

  for (const [recurso, delta] of Object.entries(efectos.recursos ?? {})) {
    const valorActual = sietch[recurso] ?? 0;
    sietch[recurso] = Math.max(0, valorActual + delta);
  }

  if (typeof efectos.poblacion === "number") {
    sietch.poblacion = Math.max(0, (sietch.poblacion ?? 0) + efectos.poblacion);
  }

  for (const [indicador, delta] of Object.entries(efectos.indicadores ?? {})) {
    const valorActual = sietch[indicador] ?? 0;
    sietch[indicador] = Math.min(100, Math.max(0, valorActual + delta));
  }

  return true;
}
