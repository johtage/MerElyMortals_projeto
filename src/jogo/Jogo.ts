import { Jogador } from "../personagens/Jogador.js";
import { Guerreiro } from "../personagens/Guerreiro.js";
import { Mago } from "../personagens/Mago.js";

export class Jogo {
    private _jogadores: Jogador[] = [];

    incluir(jogador: Jogador): boolean {
        for (const j of this._jogadores) {
            if (j.id === jogador.id) {
                return false;
            }
        }
        this._jogadores.push(jogador);
        return true;
    }

    consultar(id: number): Jogador | null {
        for (let i = 0; i < this._jogadores.length; i++) {
            if (id === this._jogadores[i].id) {
                return this._jogadores[i];
            }
        }
        return null;
    }

    excluir(id: number): boolean {
        const posicao = this._jogadores.findIndex(j => j.id === id);
        if (posicao === -1) {
            return false;
        }
        this._jogadores.splice(posicao, 1);
        return true;
    }

    public reviver(jogador: Jogador): void {
        if (this.consultar(jogador.id)) {
            jogador.limparEfeitos();
            jogador.recuperarVida(100);
        }
    }

    listarJogadoresVivos(): Jogador[] {
        const jogadoresVivos: Jogador[] = [];
        for (const j of this._jogadores) {
            if (j.estaVivo()) {
                jogadoresVivos.push(j);
            }
        }
        return jogadoresVivos;
    }

    contarJogadoresVivos(): number {
        return this.listarJogadoresVivos().length;
    }

    // ---------- Modo DUELO ----------
    batalhar(idAtacante: number, idAdversario: number): void {
        const atacante = this.consultar(idAtacante);
        const adversario = this.consultar(idAdversario);
        if (atacante === null || adversario === null) {
            return;
        }
        if (atacante.id === adversario.id) {
            return;
        }
        if (!atacante.estaVivo() || !adversario.estaVivo()) {
            return;
        }
        this.executarTurno(atacante, adversario, false);
    }

    // ---------- Modo DUELO (com exceções) ----------
    // Dois jogadores se enfrentam, alternando ataques normais até um cair.
    // Retorna o relato da batalha para a interface exibir.
    duelar(idA: number, idB: number, limiteRodadas: number = 100): string[] {
        return this.conduzirDuelo(idA, idB, false, limiteRodadas);
    }

    // Uma única ação do duelo, para a interface avançar turno a turno (botão "Atacar").
    duelarTurno(idAtacante: number, idAdversario: number): string {
        const atacante = this.obterJogador(idAtacante);
        const adversario = this.obterJogador(idAdversario);
        this.validarDuelo(atacante, adversario);
        const relato = this.executarTurno(atacante, adversario, false);
        if(!adversario.estaVivo() && atacante.estaVivo()){
            atacante.registrarVitorias();
        }
        return relato;
    }

    // ---------- Modo AUTOMÁTICO ----------
    // É um duelo, mas cada jogador escolhe a ação sozinho (agirAutomatico),
    // por exemplo o Mago recupera mana quando está sem. Bom para testes.
    batalharAutomatico(idA: number, idB: number, limiteRodadas: number = 100): string[] {
        return this.conduzirDuelo(idA, idB, true, limiteRodadas);
    }

    /* ---------- Modo TORNEIO ---------- 
    Os jogadores batalham em pares, o vencedor avança de fase.
    A vida não é recuperada, mas os efeitos aplicados são limpos.
    O número de fases é baseado no número de Jogadores Cadastrados.*/
    torneio(limiteRodadas: number = 100): string[] {
    let participantes = this.listarJogadoresVivos();
    if (participantes.length < 2) {
        throw new BatalhaInvalidaError("O torneio precisa de pelo menos 2 jogadores vivos.");
    }

    const log: string[] = [];
    let fase = 1;

    while (participantes.length > 1) {
        log.push(`--- Fase ${fase} (${participantes.length} jogadores) ---`);
        const vencedores: Jogador[] = [];

        for (let i = 0; i < participantes.length; i += 2) {
            const a = participantes[i];
            const b = participantes[i + 1];

            if (b === undefined) {
                log.push(`${a.nome} avança direto (sem adversário).`);
                vencedores.push(a);
                continue;
            }
            
            a.limparEfeitos();
            b.limparEfeitos();
            this.conduzirDuelo(a.id, b.id, true, limiteRodadas); // a luta acontece, mas o relato dela não entra no log
            const vencedor = this.definirVencedor(a, b);
            log.push(`${a.nome} x ${b.nome} → ${vencedor.nome} avança`);
            vencedores.push(vencedor);
        }

        participantes = vencedores;
        fase++;
    }

    log.push(`${participantes[0].nome} é o campeão do torneio!`);
    return log;
}


private definirVencedor(a: Jogador, b: Jogador): Jogador {
    if (!b.estaVivo()) return a;
    if (!a.estaVivo()) return b;
    return b.vida > a.vida ? b : a;
}

    recuperarMana(id: number, valor: number): void {
        const jogador = this.consultar(id);
        if (!(jogador instanceof Mago)) {
            throw new InstanciaInvalidaError(id, "Mago");
        }
        if (jogador.estaVivo()) {
            jogador.recuperarMana(valor);
        }
    }

    consultarMaisForte(): Jogador | null {
        let maisForte: Jogador | null = null;
        for (const j of this._jogadores) {
            if (!j.estaVivo()) {
                continue;
            }
            if (maisForte === null || maisForte.forcaAtaque < j.forcaAtaque) {
                maisForte = j;
            }
        }
        return maisForte;
    }

    // ---------- Apoio (privados) ----------
    private obterJogador(id: number): Jogador {
        const jogador = this.consultar(id);
        if (jogador === null) {
            throw new JogadorInexistenteError(id);
        }
        return jogador;
    }

    private validarDuelo(a: Jogador, b: Jogador): void {
        if (a.id === b.id) {
            throw new BatalhaInvalidaError("Um jogador não pode lutar contra si mesmo.");
        }
        if (!a.estaVivo() || !b.estaVivo()) {
            throw new BatalhaInvalidaError("Os dois jogadores precisam estar vivos.");
        }
    }

    // Base compartilhada pelo duelo e pelo modo automático (evita duplicação).
    private conduzirDuelo(idA: number, idB: number, automatico: boolean, limiteRodadas: number): string[] {
        const a = this.obterJogador(idA);
        const b = this.obterJogador(idB);
        this.validarDuelo(a, b);

        const log: string[] = [];
        for (let rodada = 1; rodada <= limiteRodadas && a.estaVivo() && b.estaVivo(); rodada++) {
            log.push(this.executarTurno(a, b, automatico));
            if (a.estaVivo() && b.estaVivo()) {
                log.push(this.executarTurno(b, a, automatico));
            }
        }
        log.push(this.resumirResultado(a, b));
        return log;
    }

    // Turno único usado por TODOS os modos: valida alcance, esquiva, ataque e efeitos.
    private executarTurno(atacante: Jogador, alvo: Jogador, automatico: boolean): string {
        let mensagem: string;
        if (alvo.esquivar()) {
            atacante.aoErrar();
            mensagem = `${alvo.nome} esquivou do ataque de ${atacante.nome}!`;
        } else if (automatico) {
            const chance = Math.random();
            if (atacante.vida <= 15 && chance < 0.85) {
                const vidaAntes = atacante.vida;
                atacante.recuperarVida(20);
                mensagem = `${atacante.nome} recuperou ${atacante.vida - vidaAntes} de vida no modo automático (Vida: ${atacante.vida}).`;
            } else if (atacante.vida <= 35 && chance < 0.65) {
                const vidaAntes = atacante.vida;
                atacante.recuperarVida(20);
                mensagem = `${atacante.nome} recuperou ${atacante.vida - vidaAntes} de vida no modo automático (Vida: ${atacante.vida}).`;
            } else if (atacante instanceof Mago && atacante.mana < 10 && chance < 0.60) {
                const manaAntes = atacante.mana;
                this.recuperarMana(atacante.id, 15);
                mensagem = `${atacante.nome} recuperou ${atacante.mana - manaAntes} de mana no modo automático (Mana: ${atacante.mana}).`;
            } else {
                mensagem = atacante.agirAutomatico(alvo);
            }
        } else {
            const vidaAntes = alvo.vida;
            atacante.atacar(alvo);
            mensagem = `${atacante.nome} atacou ${alvo.nome} e causou ${vidaAntes - alvo.vida} de dano.`;
        }
        atacante.finalizarAcao();
        return mensagem;
    }

    private resumirResultado(a: Jogador, b: Jogador): string {
        if (a.estaVivo() && !b.estaVivo()) {
            a.registrarVitorias();
            return `${a.nome} venceu a batalha!`;
        }
        if (b.estaVivo() && !a.estaVivo()) {
            b.registrarVitorias();
            return `${b.nome} venceu a batalha!`;
        }
        return "A batalha terminou sem vencedor (limite de rodadas atingido).";
    }

    public consultarMaisVitorioso(): Jogador | null {
        let lider = null
        for(const j of this._jogadores){
            if(j.vitorias === 0){
                continue;
            }
            if(lider === null || j.vitorias > lider.vitorias){
                lider = j;
            }
        }
        return lider;

    }
}

export class JogadorDuplicadoError extends Error {
    constructor(id: number) {
        super(`Erro ! Jogador com id ${id} já está cadastrado.`);
        this.name = "JogadorDuplicadoError";
    }
}

export class JogadorInexistenteError extends Error {
    constructor(id: number) {
        super(`Erro ! Jogador com id ${id} não foi encontrado.`);
        this.name = "JogadorInexistenteError";
    }
}

export class BatalhaInvalidaError extends Error {
    constructor(motivo: string = "Batalha inválida.") {
        super(`Erro ! ${motivo}`);
        this.name = "BatalhaInvalidaError";
    }
}

export class InstanciaInvalidaError extends Error {
    constructor(id: number, nome_instancia: string) {
        super(`Erro ! Jogador id ${id} não é da instância ${nome_instancia}.`);
        this.name = "InstanciaInvalidaError";
    }
}