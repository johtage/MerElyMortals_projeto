//Teste Gerados com ia, sob supervisão de 2 colaboradores
import { Jogador } from "../personagens/Jogador.js";
import { Guerreiro } from "../personagens/Guerreiro.js";
import { Mago } from "../personagens/Mago.js";
import { Majin } from "../personagens/Majin.js";
import { Duelista } from "../personagens/Duelista.js";
import { Ladino } from "../personagens/Ladino.js";
import { Amedrontar } from "../efeitos/Amedrontar.js";
import { Corrupcao } from "../efeitos/Corrupcao.js";
import { Jogo, BatalhaInvalidaError, JogadorInexistenteError } from "../jogo/Jogo.js";

// ---------- TESTES AUTOMÀTICOS ----------
let aprovados = 0;
const falhas: string[] = [];

function teste(nome: string, corpo: () => void): void {
    try {
        corpo();
        aprovados++;
        console.log(`  OK    ${nome}`);
    } catch (erro) {
        const motivo = erro instanceof Error ? erro.message : String(erro);
        falhas.push(`${nome}: ${motivo}`);
        console.log(`  FALHA ${nome}\n        ${motivo}`);
    }
}

function esperarIgual<T>(atual: T, esperado: T, descricao: string): void {
    if (atual !== esperado) {
        throw new Error(`${descricao} — esperado ${esperado}, recebido ${atual}`);
    }
}

function esperarErro(corpo: () => void, tipo: new (...args: any[]) => Error, descricao: string): void {
    try {
        corpo();
    } catch (erro) {
        if (erro instanceof tipo) return;
        throw new Error(`${descricao} — lançou erro de outro tipo: ${erro}`);
    }
    throw new Error(`${descricao} — nenhum erro foi lançado`);
}

// sorteio previsível: devolve os valores da lista, na ordem
function sequencia(...valores: number[]): () => number {
    let i = 0;
    return () => valores[Math.min(i++, valores.length - 1)];
}

console.log("\nTestes — Merely Mortals\n");

// ---------- Personagens ----------
teste("1. Guerreiro (ataque 15 + bônus 5) causa 20 de dano", () => {
    const guerreiro = new Guerreiro(1, "Thor", 100, 15, 5);
    const alvo = new Jogador(2, "Alvo", 100, 10);
    guerreiro.atacar(alvo);
    esperarIgual(alvo.vida, 80, "vida do alvo");
});

teste("2. Mago com mana ataca duas vezes (30 de dano) e gasta 10 de mana", () => {
    const mago = new Mago(1, "Merlin", 100, 15, 50);
    const alvo = new Jogador(2, "Alvo", 100, 10);
    mago.atacar(alvo);
    esperarIgual(alvo.vida, 70, "vida do alvo");
    esperarIgual(mago.mana, 40, "mana do mago");
});

teste("3. Mago sem mana ataca uma vez só (15 de dano) e mana não muda", () => {
    const mago = new Mago(1, "Merlin", 100, 15, 5);
    const alvo = new Jogador(2, "Alvo", 100, 10);
    mago.atacar(alvo);
    esperarIgual(alvo.vida, 85, "vida do alvo");
    esperarIgual(mago.mana, 5, "mana do mago");
});

teste("4. Duelista acumula combo: 1º golpe 15, 2º golpe 17", () => {
    const duelista = new Duelista(1, "Kai", 100, 15, sequencia(0.9));
    const alvo = new Jogador(2, "Alvo", 100, 10);
    duelista.atacar(alvo);
    esperarIgual(alvo.vida, 85, "vida após 1º golpe");
    duelista.atacar(alvo);
    esperarIgual(alvo.vida, 68, "vida após 2º golpe");
    esperarIgual(duelista.combo, 4, "combo");
});

teste("5. Duelista perde o combo ao receber dano", () => {
    const duelista = new Duelista(1, "Kai", 100, 15, sequencia(0.9));
    const alvo = new Jogador(2, "Alvo", 100, 10);
    duelista.atacar(alvo);
    esperarIgual(duelista.combo, 2, "combo antes");
    duelista.receberDano(10);
    esperarIgual(duelista.combo, 0, "combo depois");
});

teste("6. Duelista esquiva quando o sorteio é menor que 25%", () => {
    esperarIgual(new Duelista(1, "Kai", 100, 15, sequencia(0.05)).esquivar(), true, "sorteio 0.05");
    esperarIgual(new Duelista(1, "Kai", 100, 15, sequencia(0.5)).esquivar(), false, "sorteio 0.5");
});

// ---------- Efeitos ----------
teste("7. Amedrontar reduz o dano de 15 para 12", () => {
    const atacante = new Jogador(1, "A", 100, 15);
    const alvo = new Jogador(2, "B", 100, 10);
    atacante.aplicarEfeito(new Amedrontar(3));
    atacante.atacar(alvo);
    esperarIgual(alvo.vida, 88, "vida do alvo");
});

teste("8. Corrupção reduz a cura de 20 para 8", () => {
    const jogador = new Jogador(1, "A", 50, 10);
    jogador.aplicarEfeito(new Corrupcao(3));
    jogador.recuperarVida(20);
    esperarIgual(jogador.vida, 58, "vida após cura");
});

teste("9. Ladino aplica Sangramento; ao agir, o alvo perde 5 de vida e a duração cai para 2", () => {
    const ladino = new Ladino(1, "Sombra", 100, 15, sequencia(0));
    const alvo = new Jogador(2, "Alvo", 100, 10);
    ladino.atacar(alvo);
    esperarIgual(alvo.vida, 85, "vida após golpe");
    esperarIgual(alvo.obterEfeitosAtivos().length, 1, "efeitos ativos");
    alvo.finalizarAcao();
    esperarIgual(alvo.vida, 80, "vida após sangrar");
    esperarIgual(alvo.obterEfeitosAtivos()[0].duracao, 2, "duração restante");
});

teste("10. Reaplicar o mesmo efeito renova a duração (não duplica)", () => {
    const jogador = new Jogador(1, "A", 100, 10);
    jogador.aplicarEfeito(new Amedrontar(3));
    jogador.finalizarAcao(); // duração 3 -> 2
    jogador.aplicarEfeito(new Amedrontar(3));
    const efeitos = jogador.obterEfeitosAtivos();
    esperarIgual(efeitos.length, 1, "quantidade de efeitos");
    esperarIgual(efeitos[0].duracao, 3, "duração renovada");
});

teste("11. Majin aplica Amedrontar (sorteios 0.1 e 0.2) ou Corrupção (0.1 e 0.9)", () => {
    const alvo1 = new Jogador(2, "B", 100, 10);
    new Majin(1, "Boo", 100, 12, sequencia(0.1, 0.2)).atacar(alvo1);
    esperarIgual(alvo1.obterEfeitosAtivos()[0].nome, "Amedrontar", "efeito com 0.2");

    const alvo2 = new Jogador(3, "C", 100, 10);
    new Majin(4, "Boo2", 100, 12, sequencia(0.1, 0.9)).atacar(alvo2);
    esperarIgual(alvo2.obterEfeitosAtivos()[0].nome, "Corrupção", "efeito com 0.9");
});

// ---------- Jogo e exceções ----------
teste("12. Jogo não aceita ID repetido e devolve null para ID inexistente", () => {
    const jogo = new Jogo();
    esperarIgual(jogo.incluir(new Jogador(1, "A", 100, 10)), true, "primeira inclusão");
    esperarIgual(jogo.incluir(new Jogador(1, "B", 100, 10)), false, "ID repetido");
    esperarIgual(jogo.consultar(99), null, "consulta de ID inexistente");
});

teste("13. Duelo com jogador inexistente lança JogadorInexistenteError", () => {
    const jogo = new Jogo();
    jogo.incluir(new Jogador(1, "A", 100, 10));
    esperarErro(() => jogo.duelarTurno(1, 99), JogadorInexistenteError, "duelarTurno");
});

teste("14. Duelo de um jogador contra ele mesmo lança BatalhaInvalidaError", () => {
    const jogo = new Jogo();
    jogo.incluir(new Jogador(1, "A", 100, 10));
    esperarErro(() => jogo.duelarTurno(1, 1), BatalhaInvalidaError, "duelarTurno");
});

teste("15. Duelo por turnos: o golpe que mata registra a vitória do atacante", () => {
    const jogo = new Jogo();
    const forte = new Jogador(1, "Forte", 100, 100);
    jogo.incluir(forte);
    jogo.incluir(new Jogador(2, "Fraco", 100, 10));
    jogo.duelarTurno(1, 2);
    esperarIgual(forte.vitorias, 1, "vitórias");
    esperarIgual(jogo.consultarMaisVitorioso()?.id, 1, "líder do placar");
});

teste("16. Batalha automática registra a vitória de quem sobrou", () => {
    const jogo = new Jogo();
    const forte = new Jogador(1, "Forte", 100, 100);
    jogo.incluir(forte);
    jogo.incluir(new Jogador(2, "Fraco", 100, 10));
    jogo.batalharAutomatico(1, 2);
    esperarIgual(forte.vitorias, 1, "vitórias");
});

// ---------- Torneio ----------
teste("17. Torneio com menos de 2 jogadores lança BatalhaInvalidaError", () => {
    const jogo = new Jogo();
    jogo.incluir(new Jogador(1, "A", 100, 10));
    esperarErro(() => jogo.torneio(), BatalhaInvalidaError, "torneio com 1 jogador");
});

teste("18. Torneio com 5 jogadores tem 3 fases e o campeão é o mais forte", () => {
    const jogo = new Jogo();
    const forte = new Jogador(1, "Campeao", 100, 100);
    jogo.incluir(forte);
    for (let id = 2; id <= 5; id++) {
        jogo.incluir(new Jogador(id, `J${id}`, 100, 15));
    }
    const relato = jogo.torneio();
    esperarIgual(relato.some((l) => l.includes("Fase 3")), true, "existe a fase 3");
    esperarIgual(relato.some((l) => l.includes("Fase 4")), false, "não existe a fase 4");
    esperarIgual(relato[relato.length - 1], "Campeao é o campeão do torneio!", "última linha");
    esperarIgual(forte.vitorias, 3, "vitórias do campeão");
});

// ---------- Resultado ----------
console.log(`\n${aprovados} aprovados, ${falhas.length} falhas.\n`);
if (falhas.length > 0) {
    throw new Error(`Testes com falha:\n- ${falhas.join("\n- ")}`);
}