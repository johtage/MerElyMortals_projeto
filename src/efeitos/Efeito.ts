import type { Jogador } from "../personagens/Jogador.js";

export class Efeito{
    private _nome: string;
    private _duracao: number;

    constructor(nome: string, duracao: number){
        this.validarNomeDuracao(nome, duracao);
        this._nome = nome;
        this._duracao = duracao;
    }

    private validarNomeDuracao(n: string, d: number): void{
        if(n.trim().length === 0 || d <= 0){
            throw new Error(`ERRO: Nome e/ou Duração inválidos`)
        }
    }

    get nome(): string { return this._nome; }
    get duracao(): number { return this._duracao; }


    modificarDano(valor: number): number{
        return valor;
    }
    modificarRecuperacao(valor: number): number{
        return valor;
    }


    consumirDuracao(): void{
        this._duracao = Math.max(0, this._duracao - 1);
    }

    expirou(): boolean{
        return this._duracao === 0
    }

    renovarDuracao(novaDuracao: number): void{
        if(novaDuracao <= 0){
            return;
        }
        this._duracao = Math.max(this._duracao, novaDuracao);
    }
    aoAtacar(portador: Jogador): void{
        return;
    }

}