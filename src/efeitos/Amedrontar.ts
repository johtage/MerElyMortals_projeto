import { Efeito } from "./Efeito.js";

export class Amedrontar extends Efeito{
    private static readonly FATOR: number = 0.8;

    constructor(duracao: number){
        super("Amedrontar", duracao);
    }

    override modificarDano(valor: number): number {
        return Math.round(super.modificarDano(valor) * Amedrontar.FATOR);

    }
}