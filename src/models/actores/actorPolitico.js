// Define Harkonnen, Atreides, Imperio y Fremen; cada actor conserva una relación independiente con el sietch.
import { Relacion } from "./relacion.js";

export class ActorPolitico {
  constructor(id, nombre, valorInicial = 0) {
    this.id = id;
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

  obtenerResumen() {
    return {
      id: this.id,
      nombre: this.nombre,
      relacion: this.relacion.valor,
      estado: this.obtenerEstado()
    };
  }
}

export class Harkonnen extends ActorPolitico {
  constructor() {
    super("harkonnen", "Casa Harkonnen");
  }
}

export class Atreides extends ActorPolitico {
  constructor() {
    super("atreides", "Casa Atreides");
  }
}

export class Imperio extends ActorPolitico {
  constructor() {
    super("imperio", "Imperio");
  }
}

export class Fremen extends ActorPolitico {
  constructor() {
    super("fremen", "Comunidades Fremen");
  }
}