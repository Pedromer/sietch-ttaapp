// Crea la estrategia Precavida, Equilibrada o Audaz a partir del tipo elegido.
import {
    EstrategiaPrecavida,
    EstrategiaEquilibrada,
    EstrategiaAudaz
} from "../models/estrategias/estrategiasConcretas.js";

export class FabricaEstrategias {
    crearEstrategia(tipo) {
        switch (tipo) {
            case "precavida":
                return new EstrategiaPrecavida();

            case "equilibrada":
                return new EstrategiaEquilibrada();

            case "audaz":
                return new EstrategiaAudaz();

            default:
                throw new Error(`Tipo de estrategia desconocido: ${tipo}`);
        }
    }
}