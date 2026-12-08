// Muestra población, recursos, influencia, estabilidad y actores ordenados por relación.
export function renderEstado(simulacion) {
    const estado = simulacion.sietch.obtenerEstado();

    document.querySelector('[data-value="turno"]').textContent =
        simulacion.turnoActual;
    document.querySelector('[data-value="poblacion"]').textContent =
        estado.poblacion;
    document.querySelector('[data-value="agua"]').textContent =
        estado.agua;
    document.querySelector('[data-value="alimentos"]').textContent =
        estado.alimentos;
    document.querySelector('[data-value="especia"]').textContent =
        estado.especia;
    document.querySelector('[data-value="influencia"]').textContent =
        estado.influenciaPolitica;
    document.querySelector('[data-value="estabilidad"]').textContent =
        estado.estabilidad;
    document.querySelector('[data-value="condicion"]').textContent =
        estado.condicionSocial;

    const listaActores = document.querySelector(".lista-actores");
    const actores = simulacion.actores.slice().sort(
        (a, b) => a.relacion.valor - b.relacion.valor
    );

    listaActores.replaceChildren();

    actores.forEach((actor) => {
        const item = document.createElement("li");
        const nombre = document.createElement("span");
        const relacion = document.createElement("strong");

        nombre.textContent = actor.nombre;
        relacion.textContent = actor.relacion.valor
            + " · "
            + actor.obtenerEstado();

        item.append(nombre, relacion);
        listaActores.append(item);
    });
}