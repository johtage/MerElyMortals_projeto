import { Jogador } from "./Jogador.js";
export class Guerreiro extends Jogador {
    constructor(id, nome, vida, forcaAtaque, bonusAtaque) {
        super(id, nome, vida, forcaAtaque);
        this.validarBonus(bonusAtaque);
        this._bonusAtaque = bonusAtaque;
    }
    validarBonus(bonus) {
        if (bonus < 0) {
            throw new Error(`O bonus nao pode ser negativo`);
        }
    }
    get bonusAtaque() {
        return this._bonusAtaque;
    }
    set bonusAtaque(novoBonus) {
        this.validarBonus(novoBonus);
        this._bonusAtaque = novoBonus;
    }
    atacar(alvo) {
        super.atacar(alvo);
        this.causarDano(alvo, this.bonusAtaque);
    }
}
