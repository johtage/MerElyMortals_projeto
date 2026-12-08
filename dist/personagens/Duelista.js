import { Jogador } from "./Jogador.js";
export class Duelista extends Jogador {
    constructor(id, nome, vida, forcaAtaque, sorteio = Math.random) {
        super(id, nome, vida, forcaAtaque);
        this._sorteio = sorteio;
        this._combo = 0;
    }
    get combo() { return this._combo; }
    atacar(alvo) {
        super.atacar(alvo);
        this.causarDano(alvo, this._combo);
        this._combo = Math.min(Duelista.COMBO, this._combo + 2);
    }
    esquivar() {
        return this._sorteio() < Duelista.CHANCE;
    }
    aoErrar() {
        this._combo = 0;
    }
    receberDano(valor) {
        if (valor > 0) {
            super.receberDano(valor);
            this._combo = 0;
        }
    }
}
Duelista.CHANCE = 0.25;
Duelista.COMBO = 10;
