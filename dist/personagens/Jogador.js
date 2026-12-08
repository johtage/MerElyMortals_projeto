export class Jogador {
    constructor(id, nome, vida, forcaAtaque) {
        this._efeitos = [];
        this._vitorias = 0;
        this._derrotas = 0;
        // validacoes de entrada 
        if (vida < 0 || vida > 100) {
            throw new Error('A vida inicial deve estar entre 0 e 100');
        }
        else if (forcaAtaque <= 0) {
            throw new Error('O ataque inicial deve ser positivo');
        }
        this.validarNome(nome);
        this._id = id;
        this._nome = nome;
        this._vida = vida;
        this._forcaAtaque = forcaAtaque;
    }
    // liberacao dos atributos para leitura 
    get id() {
        return this._id;
    }
    get nome() {
        return this._nome;
    }
    get vida() {
        return this._vida;
    }
    get forcaAtaque() {
        return this._forcaAtaque;
    }
    get vitorias() {
        return this._vitorias;
    }
    //libera alteracao no atributo nome, se for válido
    set nome(novoNome) {
        this.validarNome(novoNome);
        this._nome = novoNome;
    }
    //metodos
    validarNome(nome) {
        if (nome.trim().length === 0) {
            throw new Error('ERRO: O nome não deve estar vazio');
        }
    }
    receberDano(valor) {
        if (valor <= 0) {
            return;
        }
        this._vida = Math.max(0, this._vida - valor);
    }
    recuperarVida(valor) {
        if (valor <= 0) {
            return;
        }
        this._vida = Math.min(100, this._vida + this.filtrarRecuperacao(valor));
    }
    estaVivo() {
        return this._vida > 0;
    }
    atacar(alvo) {
        this.causarDano(alvo, this._forcaAtaque);
    }
    aplicarEfeito(efeito) {
        for (const e of this._efeitos) {
            if (e.nome === efeito.nome && !e.expirou()) {
                e.renovarDuracao(efeito.duracao);
                return;
            }
        }
        this._efeitos.push(efeito);
    }
    obterEfeitosAtivos() {
        return this._efeitos
            .filter((e) => !e.expirou())
            .map((e) => ({ nome: e.nome, duracao: e.duracao }));
    }
    limparEfeitos() {
        this._efeitos = [];
    }
    causarDano(alvo, dano) {
        let danoFinal = dano;
        for (const efeito of this._efeitos) {
            danoFinal = efeito.modificarDano(danoFinal);
        }
        alvo.receberDano(danoFinal);
    }
    filtrarRecuperacao(valor) {
        let recuperacao = valor;
        for (const efeito of this._efeitos) {
            recuperacao = efeito.modificarRecuperacao(recuperacao);
        }
        return recuperacao;
    }
    finalizarAcao() {
        for (const e of this._efeitos) {
            e.aoAtacar(this);
            e.consumirDuracao();
        }
        this._efeitos = this._efeitos.filter(e => !e.expirou());
    }
    esquivar() { return false; }
    aoErrar() { return; }
    // modo automático: o jogador escolhe a ação sozinho (por padrão, ataca)
    agirAutomatico(alvo) {
        const vidaAntes = alvo.vida;
        this.atacar(alvo);
        return `${this.nome} atacou ${alvo.nome} e causou ${vidaAntes - alvo.vida} de dano.`;
    }
    registrarVitorias() {
        return this._vitorias += 1;
    }
}
