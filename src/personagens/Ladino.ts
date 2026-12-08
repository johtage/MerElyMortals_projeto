import { Jogador } from "./Jogador.js";
import { Sangramento } from "../efeitos/Sangramento.js";

export class Ladino extends Jogador{
    private static readonly CHANCE_SANGRAMENTO: number = 0.4;
    private static readonly DURACAO: number = 3;
    private _sorteio: () => number;

    constructor(id: number, nome: string, vida: number, forcaAtaque: number, sorteio: () => number = Math.random){
        super(id, nome, vida, forcaAtaque);
        this._sorteio = sorteio;
    }

    override atacar(alvo: Jogador): void {
        super.atacar(alvo);
        if(!alvo.estaVivo()){
            return
        }
        if(this._sorteio() < Ladino.CHANCE_SANGRAMENTO){
            alvo.aplicarEfeito(new Sangramento(Ladino.DURACAO));
        }
    }
}