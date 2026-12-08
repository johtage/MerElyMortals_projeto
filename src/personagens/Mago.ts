import {Jogador} from "./Jogador.js";

export class Mago extends Jogador{
    private _mana: number;

    constructor(id: number, nome: string, vida: number, forcaAtaque: number, mana: number){
        super(id, nome, vida, forcaAtaque);
        if(mana < 0 || mana > 100){
            throw new Error(`O valor da mana inicial deve estar entre 0 e 100`)
        }
        this._mana = mana;
    }

    get mana(): number{
        return this._mana;
    }

    private reduzirMana(valor: number): void{
        this._mana = Math.max(0, this._mana - valor);
    }

    override atacar(alvo: Jogador): void {
        if(this.mana >= 10) {
            super.atacar(alvo);
            super.atacar(alvo);
            this.reduzirMana(15);
        }
        else{
            super.atacar(alvo)
        }
    }

    public recuperarMana(valor: number): void{
        if(valor <= 0){
            return;
        }

        this._mana = Math.min(100, this._mana + this.filtrarRecuperacao(valor));
    }

    // modo automático: sem mana, o mago recupera antes de atacar
    override agirAutomatico(alvo: Jogador): string {
        if(this.mana < 10){
            this.recuperarMana(20);
            return `${this.nome} concentrou-se e recuperou mana (${this.mana}).`;
        }
        return super.agirAutomatico(alvo);
    }
}