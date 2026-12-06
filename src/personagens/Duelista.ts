import { Jogador } from "./Jogador";

export class Duelista extends Jogador{
    private static readonly CHANCE: number = 0.12;
    private static readonly COMBO: number = 10;
    private _combo: number;
    private _sorteio: () => number;
    

    constructor(id: number, nome: string, vida: number, forcaAtaque: number, sorteio: () => number = Math.random){
        super(id, nome, vida, forcaAtaque);
        this._sorteio = sorteio;
        this._combo = 0;
    }

    get combo(){ return this._combo; }

    override atacar(alvo: Jogador): void {
        super.atacar(alvo);
        this.causarDano(alvo, this._combo);
        this._combo = Math.min(Duelista.COMBO, this._combo + 1)
    }

    override esquivar(): boolean {
        if(this._sorteio() < Duelista.CHANCE){
            return true;
        }
        else{
            return super.esquivar()
        }
    }

    override aoErrar(): void {
        this._combo = 0;
    }

    override receberDano(valor: number): void {
        if(valor > 0){
            super.receberDano(valor);
            this._combo = 0;
        }
    }

}