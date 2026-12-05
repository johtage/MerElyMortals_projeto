export class Jogador{
    private _id: number;
    private _nome: string;
    private _vida: number;
    private _forcaAtaque: number;


    constructor(id: number, nome: string, vida: number, forcaAtaque: number){
    // validacoes de entrada 
        if(vida < 0 || vida > 100){
            throw new Error('A vida inicial deve estar entre 0 e 100');
        }
        else if(forcaAtaque <= 0){
            throw new Error('O ataque inicial deve ser positivo');
        }
        this.validarNome(nome);

    // inicializacao dos atributos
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
        this._vida = Math.min(100, this._vida + valor);
    }

    estaVivo(): boolean{
        return this._vida > 0;
    }

    atacar(alvo: Jogador): void{
        alvo.receberDano(this._forcaAtaque);
    }

}