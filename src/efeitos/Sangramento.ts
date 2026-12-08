import { Efeito } from "./Efeito.js";
import { Jogador } from "../personagens/Jogador.js";

export class Sangramento extends Efeito{
    private static readonly DANO: number = 5;

    constructor(duracao: number){
        super("Sangramento", duracao);
    }

    override aoAtacar(portador: Jogador): void {
          portador.receberDano(Sangramento.DANO)
    }
}