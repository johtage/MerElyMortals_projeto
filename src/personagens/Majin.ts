import { Jogador } from "./Jogador.js";
import { Amedrontar } from "../efeitos/Amedrontar.js";
import { Corrupcao } from "../efeitos/Corrupcao.js";

export class Majin extends Jogador{
    private static readonly CHANCE: number = 0.3; 
    private static readonly DURACAO: number = 3;
    private _sorteio: () => number;

    constructor(id:number, nome:string, vida:number, forcaAtaque:number, sorteio: () => number = Math.random){
        super(id, nome, vida, forcaAtaque);
        this._sorteio = sorteio;
    }


    override atacar(alvo: Jogador): void {
        super.atacar(alvo);
        if(!alvo.estaVivo()){ return; }

        if(this._sorteio() < Majin.CHANCE){
            if(this._sorteio() < 0.5){
                alvo.aplicarEfeito(new Amedrontar(Majin.DURACAO));
            }
            else{ 
                alvo.aplicarEfeito(new Corrupcao(Majin.DURACAO)); 
            }
        }
    }
}