// Crea exploración, abastecimiento o negociación a partir del tipo elegido.
import { MisionExploracion } from "../models/misiones/misionExploracion.js";
import { MisionAbastecimiento } from "../models/misiones/misionAbastecimiento.js";
import { MisionNegociacion } from "../models/misiones/misionNegociacion.js";

export class FabricaMisiones {
    crearMision(tipo) {
        switch (tipo) {
            case "exploracion":
                return new MisionExploracion();

            case "abastecimiento":
                return new MisionAbastecimiento();

            case "negociacion":
                return new MisionNegociacion();

            default:
                throw new Error(`Tipo de misión desconocido: ${tipo}`);
        }
    }
}