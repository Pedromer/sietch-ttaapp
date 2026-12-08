// Muestra las decisiones registradas y, al terminar, los turnos, recursos, relaciones y desenlace final.
export function renderHistorialInforme(simulacion) {
    const registros = simulacion.historial.obtener();
    const historial = document.querySelector('[data-list="historial"]');

    historial.replaceChildren();

    if (registros.length === 0) {
        const item = document.createElement("li");
        item.textContent = "La simulación todavía no registra acciones.";
        historial.append(item);
    } else {
        registros.forEach((registro) => {
            const item = document.createElement("li");
            item.textContent = registro.descripcion;
            historial.append(item);
        });
    }

    const informe = document.querySelector("#informe-final");
    const columnas = document.querySelector(".columnas");

    if (!simulacion.finalizada) {
        informe.hidden = true;
        columnas.hidden = false;
        return;
    }

    const datos = simulacion.generarInformeFinal();
    const resultado = document.querySelector('[data-value="resultado-final"]');
    const resumen = document.querySelector('[data-section="resumen-final"]');
    const historialFinal = document.querySelector(
        '[data-list="historial-final"]'
    );

    resultado.textContent = datos.resultados.join(" · ");
    resumen.replaceChildren();

    const estado = datos.estadoFinal;
    const detalle = document.createElement("p");
    detalle.textContent = "Turnos completados: " + datos.turnosCompletados
        + ". Población: " + estado.poblacion
        + ". Agua: " + estado.agua
        + ". Alimentos: " + estado.alimentos
        + ". Especia: " + estado.especia
        + ". Influencia: " + estado.influenciaPolitica
        + ". Estabilidad: " + estado.estabilidad + ".";
    resumen.append(detalle);

    const relaciones = document.createElement("p");
    const listaRelaciones = datos.relaciones.map((actor) =>
        actor.nombre + ": " + actor.relacion + " (" + actor.estado + ")"
    );
    relaciones.textContent = listaRelaciones.join(" · ");
    resumen.append(relaciones);

    historialFinal.replaceChildren();

    datos.historial.forEach((registro) => {
        const item = document.createElement("li");
        item.textContent = registro.descripcion;
        historialFinal.append(item);
    });

    informe.hidden = false;
    columnas.hidden = true;
}