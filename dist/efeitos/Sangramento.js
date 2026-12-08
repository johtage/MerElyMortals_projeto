import { Efeito } from "./Efeito.js";
export class Sangramento extends Efeito {
    constructor(duracao) {
        super("Sangramento", duracao);
    }
    aoAtacar(portador) {
        portador.receberDano(Sangramento.DANO);
    }
}
Sangramento.DANO = 5;
