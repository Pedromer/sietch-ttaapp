// Guarda una entrada del historial con su tipo, descripción y detalles.
export class RegistroHistorial {
    constructor(tipo, descripcion, detalles = {}) {
        this.tipo = tipo;
        this.descripcion = descripcion;
        this.detalles = detalles;
    }
}