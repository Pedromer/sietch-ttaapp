// Muestra el acontecimiento del turno, deshabilita decisiones sin recursos y permite avanzar si ninguna es válida.
export function renderTurnoMisiones(simulacion) {
    const acontecimiento = simulacion.obtenerAcontecimientoActual();
    const opciones = document.querySelectorAll("[data-option]");
    const botonFinalizar = document.querySelector('[data-action="finalizar-turno"]');
    const mensaje = document.querySelector('[data-value="mensaje-turno"]');

    if (acontecimiento === null) {
        return;
    }

    document.querySelector('[data-value="titulo-acontecimiento"]').textContent =
        acontecimiento.titulo;
    document.querySelector('[data-value="descripcion-acontecimiento"]').textContent =
        acontecimiento.descripcion;

    opciones.forEach((boton) => {
        const alternativa = acontecimiento.alternativas.find(
            (actual) => actual.clave === boton.dataset.option
        );

        if (!alternativa) {
            boton.hidden = true;
        } else {
            boton.hidden = false;
            boton.querySelector("span").textContent = alternativa.descripcion;
            boton.disabled = simulacion.finalizada
                || simulacion.decisionResuelta
                || !alternativa.puedeEjecutarse(simulacion.sietch);
        }
    });

    const hayAlternativaValida =
        acontecimiento.tieneAlternativaValida(simulacion.sietch);

    botonFinalizar.disabled =
        simulacion.finalizada
        || (!simulacion.decisionResuelta && hayAlternativaValida);

    if (simulacion.finalizada) {
        if (simulacion.esRebelionInmediata()) {
            mensaje.textContent = "La simulación terminó por rebelión.";
        } else {
            mensaje.textContent = "La simulación completó sus turnos.";
        }
    } else if (!hayAlternativaValida) {
        mensaje.textContent = "No hay alternativas posibles. "
            + "Podés finalizar este turno.";
    } else if (simulacion.decisionResuelta) {
        mensaje.textContent = "Decisión aplicada. Podés finalizar el turno.";
    } else {
        mensaje.textContent = "Elegí una alternativa para resolver "
            + "el acontecimiento.";
    }

    document.querySelectorAll(
        "#mision, #estrategia, #actor, [data-action='ejecutar-mision']"
    ).forEach((control) => {
        control.disabled = true;
    });
}