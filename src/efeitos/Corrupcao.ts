import { Efeito } from "./Efeito"
import type { Jogador } from "../personagens/Jogador"

export class Corrupcao extends Efeito{
    private static readonly FATOR: number = 0.4;

    constructor(duracao: number){
        super("Corrupção", duracao);
    }

    override modificarRecuperacao(valor: number): number {
        return Math.round(super.modificarRecuperacao(valor) * Corrupcao.FATOR);
    }
}