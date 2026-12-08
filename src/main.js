// Carga los diez acontecimientos desde el JSON e inicia la aplicación web.
import { Simulacion } from "./models/simulacion.js";
import { iniciarAplicacion } from "./ui/app.js";

async function iniciar() {
    try {
        const respuesta = await fetch("./data/acontecimientos.json");

        if (!respuesta.ok) {
            throw new Error(
                `No se pudo cargar acontecimientos.json (${respuesta.status}).`
            );
        }

        const acontecimientos = await respuesta.json();
        const simulacion = new Simulacion(acontecimientos);

        iniciarAplicacion(simulacion);
    } catch (error) {
        console.error(error);

        const mensaje = document.querySelector(
            '[data-value="mensaje-turno"]'
        );

        if (mensaje) {
            mensaje.textContent = `No se pudo iniciar la simulación: ${error.message}`;
        }
    }
}

iniciar();