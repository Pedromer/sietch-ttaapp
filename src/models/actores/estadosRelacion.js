// El estado aliado habilita negociaciones y el hostil aumenta el riesgo de exploración; el neutral no activa esos efectos.
export class EstadoRelacion {
  constructor(nombre) {
    this.nombre = nombre;
  }

  habilitaNegociacion() {
    return false;
  }

  incrementaRiesgoExploracion() {
    return false;
  }
}

export class EstadoHostil extends EstadoRelacion {
  constructor() {
    super("hostil");
  }

  incrementaRiesgoExploracion() {
    return true;
  }
}

export class EstadoNeutral extends EstadoRelacion {
  constructor() {
    super("neutral");
  }
}

export class EstadoAliado extends EstadoRelacion {
  constructor() {
    super("aliado");
  }

  habilitaNegociacion() {
    return true;
  }
}