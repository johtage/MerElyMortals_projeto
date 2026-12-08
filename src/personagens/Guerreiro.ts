import { Jogador } from "./Jogador.js";

export class Guerreiro extends Jogador{
    private _bonusAtaque: number;

    constructor(id: number,nome: string, vida: number, forcaAtaque: number, bonusAtaque: number){
        super(id, nome, vida, forcaAtaque);
        this.validarBonus(bonusAtaque);
        this._bonusAtaque = bonusAtaque;   
    }
 
    private validarBonus(bonus: number): void{
        if(bonus < 0){
            throw new Error(`O bonus nao pode ser negativo`);
        }
    }

    get bonusAtaque(): number{
        return this._bonusAtaque;
    }

    set bonusAtaque(novoBonus: number){
        this.validarBonus(novoBonus);
        this._bonusAtaque = novoBonus;
    }

    override atacar(alvo: Jogador): void{
        super.atacar(alvo);
        this.causarDano(alvo, this.bonusAtaque);
    }
}