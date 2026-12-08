export class Efeito {
    constructor(nome, duracao) {
        this.validarNomeDuracao(nome, duracao);
        this._nome = nome;
        this._duracao = duracao;
    }
    validarNomeDuracao(n, d) {
        if (n.trim().length === 0 || d <= 0) {
            throw new Error(`ERRO: Nome e/ou Duração inválidos`);
        }
    }
    get nome() { return this._nome; }
    get duracao() { return this._duracao; }
    modificarDano(valor) {
        return valor;
    }
    modificarRecuperacao(valor) {
        return valor;
    }
    consumirDuracao() {
        this._duracao = Math.max(0, this._duracao - 1);
    }
    expirou() {
        return this._duracao === 0;
    }
    renovarDuracao(novaDuracao) {
        if (novaDuracao <= 0) {
            return;
        }
        this._duracao = Math.max(this._duracao, novaDuracao);
    }
    aoAtacar(portador) {
        return;
    }
}
