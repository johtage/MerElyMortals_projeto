import { Jogador } from "./Jogador.js";
import { Amedrontar } from "../efeitos/Amedrontar.js";
import { Corrupcao } from "../efeitos/Corrupcao.js";
export class Majin extends Jogador {
    constructor(id, nome, vida, forcaAtaque, sorteio = Math.random) {
        super(id, nome, vida, forcaAtaque);
        this._sorteio = sorteio;
    }
    atacar(alvo) {
        super.atacar(alvo);
        if (!alvo.estaVivo()) {
            return;
        }
        if (this._sorteio() < Majin.CHANCE) {
            if (this._sorteio() < 0.5) {
                alvo.aplicarEfeito(new Amedrontar(Majin.DURACAO));
            }
            else {
                alvo.aplicarEfeito(new Corrupcao(Majin.DURACAO));
            }
        }
    }
}
Majin.CHANCE = 0.4;
Majin.DURACAO = 3;
