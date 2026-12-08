// Conecta los botones de decisión y avance de turno con la simulación y vuelve a dibujar la pantalla.
import { renderEstado } from "./renderEstado.js";
import { renderHistorialInforme } from "./renderHistorialInforme.js";
import { renderTurnoMisiones } from "./renderTurnoMisiones.js";

export function iniciarAplicacion(simulacion) {
    function renderizar() {
        renderEstado(simulacion);
        renderTurnoMisiones(simulacion);
        renderHistorialInforme(simulacion);
    }

    document.querySelectorAll("[data-option]").forEach((boton) => {
        boton.addEventListener("click", () => {
            const aplicada = simulacion.resolverDecision(boton.dataset.option);

            if (!aplicada) {
                document.querySelector('[data-value="mensaje-turno"]')
                    .textContent = "No se pudo aplicar esa alternativa.";
            }

            renderizar();
        });
    });

    document.querySelector('[data-action="finalizar-turno"]')
        .addEventListener("click", () => {
            simulacion.finalizarTurno();
            renderizar();
        });

    renderizar();
}