import { Efeito } from "./Efeito.js";
export class Amedrontar extends Efeito {
    constructor(duracao) {
        super("Amedrontar", duracao);
    }
    modificarDano(valor) {
        return Math.round(super.modificarDano(valor) * Amedrontar.FATOR);
    }
}
Amedrontar.FATOR = 0.8;
