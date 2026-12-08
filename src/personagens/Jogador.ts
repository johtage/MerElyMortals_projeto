import { Efeito } from "../efeitos/Efeito.js";
export class Jogador{
    private _id: number;
    private _nome: string;
    private _vida: number;
    private _forcaAtaque: number;
    private _efeitos: Efeito[] = [];
    private _vitorias: number = 0;
    private _derrotas: number = 0;

    constructor(id: number, nome: string, vida: number, forcaAtaque: number){
    // validacoes de entrada 
        if(vida < 0 || vida > 100){
            throw new Error('A vida inicial deve estar entre 0 e 100');
        }
        else if(forcaAtaque <= 0){
            throw new Error('O ataque inicial deve ser positivo');
        }
        this.validarNome(nome);

        this._id = id;
        this._nome = nome;
        this._vida = vida;
        this._forcaAtaque = forcaAtaque;
    }

// liberacao dos atributos para leitura 
    get id(): number{
        return this._id;
    }

    get nome(): string{
        return this._nome;
    }

    get vida(): number{
        return this._vida;
    }

    get forcaAtaque(): number{
        return this._forcaAtaque
    }
    
    get vitorias(): number{
        return this._vitorias
    }




//libera alteracao no atributo nome, se for válido
    set nome(novoNome: string){
        this.validarNome(novoNome);
        this._nome = novoNome;
    }


//metodos
    validarNome(nome: string){
        if(nome.trim().length === 0){
            throw new Error('ERRO: O nome não deve estar vazio')
        }
    }


    receberDano(valor: number): void{
        if(valor <= 0){
            return;
        }
        this._vida = Math.max(0, this._vida - valor);   
    }


    recuperarVida(valor: number): void{
        if(valor <= 0){
            return;
        }
        this._vida = Math.min(100, this._vida + this.filtrarRecuperacao(valor));
    }


    estaVivo(): boolean{
        return this._vida > 0;
    }


    atacar(alvo: Jogador): void{
        this.causarDano(alvo, this._forcaAtaque);
    }


    aplicarEfeito(efeito: Efeito): void{
        for(const e of this._efeitos){
            if(e.nome === efeito.nome && !e.expirou()){    
                e.renovarDuracao(efeito.duracao);
                return;
            }
        }
        this._efeitos.push(efeito);
    }

    obterEfeitosAtivos(): Array<{ nome: string; duracao: number }> {
        return this._efeitos
            .filter((e) => !e.expirou())
            .map((e) => ({ nome: e.nome, duracao: e.duracao }));
    }

    limparEfeitos(): void{
        this._efeitos  = [];
    }


    protected causarDano(alvo: Jogador, dano: number): void{
        let danoFinal = dano;
        for(const efeito of this._efeitos){
            danoFinal = efeito.modificarDano(danoFinal);
        }
        alvo.receberDano(danoFinal);
    
    }


    protected filtrarRecuperacao(valor: number): number{
        let recuperacao = valor;
        for(const efeito of this._efeitos){
            recuperacao = efeito.modificarRecuperacao(recuperacao);
        }
        return recuperacao;
    }


    finalizarAcao(): void{
        for(const e of this._efeitos){
            e.aoAtacar(this);
            e.consumirDuracao();
        }
        this._efeitos = this._efeitos.filter(e => !e.expirou());
    }


    esquivar(): boolean{ return false; }
    aoErrar(): void { return; }

     // modo automático: o jogador escolhe a ação sozinho (por padrão, ataca)
    agirAutomatico(alvo: Jogador): string{
        const vidaAntes = alvo.vida;
        this.atacar(alvo);
        return `${this.nome} atacou ${alvo.nome} e causou ${vidaAntes - alvo.vida} de dano.`;
    }

    registrarVitorias(): number{
        return this._vitorias += 1;
    }
}

