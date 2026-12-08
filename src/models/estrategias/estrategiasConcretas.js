// Precavida suma 10 a capacidad y dificultad y aplica 75 % de recompensa y 50 % de penalización; Equilibrada no modifica; Audaz resta 10 a ambos y aplica 150 % a ambos efectos.
import { EstrategiaMision } from "./estrategiaMision.js";

export class EstrategiaPrecavida extends EstrategiaMision {
    constructor() {
        super("Precavida", 10, 10, 0.75, 0.5);
    }
}

export class EstrategiaEquilibrada extends EstrategiaMision {
    constructor() {
        super("Equilibrada", 0, 0, 1, 1);
    }
}

export class EstrategiaAudaz extends EstrategiaMision {
    constructor() {
        super("Audaz", -10, -10, 1.5, 1.5);
    }
}