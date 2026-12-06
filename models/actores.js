
/*
Cada relación tendrá un valor de −100 a 100. Los valores fuera del rango deberán ajustarse
al límite correspondiente.
Las relaciones tendrán las siguientes consecuencias:
● Con una relación inferior a −30, el actor será considerado hostil.
● Con una relación superior a 30, el actor será considerado aliado.
● Los actores aliados habilitarán misiones de negociación.
● Los actores hostiles incrementarán el riesgo de las misiones de exploración.
La interfaz deberá mostrar los actores ordenados de menor a mayor relación con la
comunidad, indicando su condición actual: hostil, neutral o aliado.
*/

class Relacion {
  get nombre() {
    return "neutral";
  }

  habilitaNegociacion() {
    return false;
  }

  incrementaRiesgoExploracion() {
    return false;
  }
}

class EstadoHostil extends Relacion {
  get nombre() {
    return "hostil";
  }

  habilitaNegociacion() {
    return false;
  }

  incrementaRiesgoExploracion() {
    return true;
  }
}

class EstadoNeutral extends Relacion {
  get nombre() {
    return "neutral";
  }

  habilitaNegociacion() {
    return false;
  }

  incrementaRiesgoExploracion() {
    return false;
  }
}

class EstadoAliado extends Relacion {
  get nombre() {
    return "aliado";
  }

  habilitaNegociacion() {
    return true;
  }

  incrementaRiesgoExploracion() {
    return false;
  }
}

class Relacion {
  constructor(valorInicial = 0) {
    this.valor = 0;
    this.estado = new EstadoNeutral();
    this.modificar(valorInicial);
  }

  modificar(delta) {
    const siguiente = this.valor + delta;
    this.valor = Math.min(100, Math.max(-100, siguiente));
    this.actualizarEstado();
  }

  actualizarEstado() {
    if (this.valor < -30) {
      this.estado = new EstadoHostil();
    } else if (this.valor > 30) {
      this.estado = new EstadoAliado();
    } else {
      this.estado = new EstadoNeutral();
    }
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

class ActorPolitico {
  constructor(nombre, valorInicial = 0) {
    this.nombre = nombre;
    this.relacion = new Relacion(valorInicial);
  }

  modificarRelacion(delta) {
    this.relacion.modificar(delta);
  }

  obtenerEstado() {
    return this.relacion.condicion;
  }

  habilitaNegociacion() {
    return this.relacion.habilitaNegociacion();
  }

  incrementaRiesgoExploracion() {
    return this.relacion.incrementaRiesgoExploracion();
  }

    puedeExplorar() {
    if (Harkonen.relacion < -50 || Imperio.relacion < -50) {
      return false;
    }
    return true;
  }

  resumenUI() {
    return {
      nombre: this.nombre,
      relacion: this.relacion.valor,
      estado: this.relacion.condicion,
      habilitaNegociacion: this.relacion.habilitaNegociacion(),
      incrementaRiesgoExploracion: this.relacion.incrementaRiesgoExploracion(),
    };
  }
}

class Imperio extends ActorPolitico {
  constructor(nombre = "Imperio", valorInicial = 0) {
    super(nombre, valorInicial);
  }
}

class Harkonen extends ActorPolitico {
  constructor(nombre = "Harkonnen", valorInicial = 0) {
    super(nombre, valorInicial);
  }
}

class Atreides extends ActorPolitico {
  constructor(nombre = "Atreides", valorInicial = 0) {
    super(nombre, valorInicial);
  }
}

class Fremen extends ActorPolitico {
  constructor(nombre = "Fremen", valorInicial = 0) {
    super(nombre, valorInicial);
  }
}

function listarActoresOrdenados(actores) {
  return [...actores]
    .sort((a, b) => a.relacion.valor - b.relacion.valor)
    .map((actor) => actor.resumenUI());
}