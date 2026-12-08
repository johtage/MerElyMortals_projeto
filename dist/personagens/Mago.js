import { Jogador } from "./Jogador.js";
export class Mago extends Jogador {
    constructor(id, nome, vida, forcaAtaque, mana) {
        super(id, nome, vida, forcaAtaque);
        if (mana < 0 || mana > 100) {
            throw new Error(`O valor da mana inicial deve estar entre 0 e 100`);
        }
        this._mana = mana;
    }
    get mana() {
        return this._mana;
    }
    reduzirMana(valor) {
        this._mana = Math.max(0, this._mana - valor);
    }
    atacar(alvo) {
        if (this.mana >= 10) {
            super.atacar(alvo);
            super.atacar(alvo);
            this.reduzirMana(15);
        }
        else {
            super.atacar(alvo);
        }
    }
    recuperarMana(valor) {
        if (valor <= 0) {
            return;
        }
        this._mana = Math.min(100, this._mana + this.filtrarRecuperacao(valor));
    }
    // modo automático: sem mana, o mago recupera antes de atacar
    agirAutomatico(alvo) {
        if (this.mana < 10) {
            this.recuperarMana(20);
            return `${this.nome} concentrou-se e recuperou mana (${this.mana}).`;
        }
        return super.agirAutomatico(alvo);
    }
}
