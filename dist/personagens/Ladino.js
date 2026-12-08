import { Jogador } from "./Jogador.js";
import { Sangramento } from "../efeitos/Sangramento.js";
export class Ladino extends Jogador {
    constructor(id, nome, vida, forcaAtaque, sorteio = Math.random) {
        super(id, nome, vida, forcaAtaque);
        this._sorteio = sorteio;
    }
    atacar(alvo) {
        super.atacar(alvo);
        if (!alvo.estaVivo()) {
            return;
        }
        if (this._sorteio() < Ladino.CHANCE_SANGRAMENTO) {
            alvo.aplicarEfeito(new Sangramento(Ladino.DURACAO));
        }
    }
}
Ladino.CHANCE_SANGRAMENTO = 0.4;
Ladino.DURACAO = 3;
