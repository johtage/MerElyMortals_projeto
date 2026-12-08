import { Efeito } from "./Efeito.js";
export class Corrupcao extends Efeito {
    constructor(duracao) {
        super("Corrupção", duracao);
    }
    modificarRecuperacao(valor) {
        return Math.round(super.modificarRecuperacao(valor) * Corrupcao.FATOR);
    }
}
Corrupcao.FATOR = 0.4;
