import { Jogo, BatalhaInvalidaError, JogadorDuplicadoError } from "./jogo/Jogo.js";
import { Ladino } from "./personagens/Ladino.js";
import { Mago } from "./personagens/Mago.js";
import { Guerreiro } from "./personagens/Guerreiro.js";
import { Majin } from "./personagens/Majin.js";
import { Duelista } from "./personagens/Duelista.js";
import type { Jogador } from "./personagens/Jogador.js";

type ChaveClasse = "ladino" | "mago" | "guerreiro" | "majin" | "duelista";
type ModoJogo = "turno" | "automatico";

interface InfoClasse {
    chave: ChaveClasse;
    nome: string;
    imagem: string;
    vidaBase: number;
    ataqueBase: number;
    descricao: string;
    criar: (id: number, nome: string) => Jogador;
}

interface EfeitoInfo {
    nome: string;
    duracao: number;
}

const CLASSES: InfoClasse[] = [
    {
        chave: "ladino",
        nome: "Ladino",
        imagem: "imagens/ladino.png",
        vidaBase: 100,
        ataqueBase: 15,
        descricao: "Ao atacar, tem chance de aplicar Sangramento no alvo, causando dano quando o portador ataca.",
        criar: (id, nome) => new Ladino(id, nome, 100, 15),
    },
    {
        chave: "mago",
        nome: "Mago",
        imagem: "imagens/mago.png",
        vidaBase: 100,
        ataqueBase: 15,
        descricao: "Começa com 50 de mana e gasta 10 de mana para executar ataques duplos.",
        criar: (id, nome) => new Mago(id, nome, 100, 15, 50),
    },
    {
        chave: "guerreiro",
        nome: "Guerreiro",
        imagem: "imagens/guerreiro.png",
        vidaBase: 100,
        ataqueBase: 15,
        descricao: "Soma bônus de ataque adicional em cada golpe desferido contra o oponente.",
        criar: (id, nome) => new Guerreiro(id, nome, 100, 15, 5),
    },
    {
        chave: "majin",
        nome: "Majin",
        imagem: "imagens/majin.png",
        vidaBase: 100,
        ataqueBase: 12,
        descricao: "Após atacar um alvo vivo, tem chance de aplicar Amedrontar ou Corrupção por 3 turnos.",
        criar: (id, nome) => new Majin(id, nome, 100, 12),
    },
    {
        chave: "duelista",
        nome: "Duelista",
        imagem: "imagens/duelista.png",
        vidaBase: 100,
        ataqueBase: 12,
        descricao: "Aumenta seu combo a cada ataque, pode esquivar de golpes e perde o combo ao errar ou receber dano.",
        criar: (id, nome) => new Duelista(id, nome, 100, 12),
    },
];

const jogo = new Jogo();
const idsSalvos: number[] = [];
const classesPorId = new Map<number, InfoClasse>();

// Navegação entre telas
const telas = Array.from(document.querySelectorAll<HTMLElement>(".tela"));

function mostrarTela(idTela: string): void {
    for (const tela of telas) {
        tela.classList.toggle("ativa", tela.id === idTela);
    }

    if (idTela === "tela-listar") {
        renderizarPilha();
    } else if (idTela === "tela-mais-forte") {
        renderizarMaisForte();
    } else if (idTela === "tela-contar-vivos") {
        renderizarContarVivos();
    } else if (idTela === "tela-preparar-batalha") {
        renderizarSelecaoDupla();
    }
}

document.querySelector("#btn-ir-cadastro")!.addEventListener("click", () => mostrarTela("tela-cadastro"));
document.querySelector("#btn-ir-batalha")!.addEventListener("click", () => mostrarTela("tela-preparar-batalha"));
document.querySelector("#btn-ir-listar")!.addEventListener("click", () => mostrarTela("tela-listar"));
document.querySelector("#btn-ir-mais-forte")!.addEventListener("click", () => mostrarTela("tela-mais-forte"));
document.querySelector("#btn-ir-contar-vivos")!.addEventListener("click", () => mostrarTela("tela-contar-vivos"));

for (const btnVoltar of Array.from(document.querySelectorAll<HTMLButtonElement>(".btn-voltar"))) {
    btnVoltar.addEventListener("click", () => {
        mostrarTela(btnVoltar.dataset.voltar ?? "tela-inicio");
    });
}

// --- TELA DE CADASTRO ---
let indiceClasse = 0;

const classeImgEl = document.querySelector<HTMLImageElement>("#classe-img")!;
const classeNomeEl = document.querySelector<HTMLHeadingElement>("#classe-nome")!;
const classeVidaEl = document.querySelector<HTMLSpanElement>("#classe-vida")!;
const classeAtaqueEl = document.querySelector<HTMLSpanElement>("#classe-ataque")!;
const classeDescricaoEl = document.querySelector<HTMLParagraphElement>("#classe-descricao")!;

const formCadastro = document.querySelector<HTMLFormElement>("#form-cadastro")!;
const cadastroNomeInput = document.querySelector<HTMLInputElement>("#cadastro-nome")!;
const cadastroIdInput = document.querySelector<HTMLInputElement>("#cadastro-id")!;
const msgCadastroEl = document.querySelector<HTMLParagraphElement>("#msg-cadastro")!;

function atualizarFichaClasse(): void {
    const info = CLASSES[indiceClasse];
    classeImgEl.src = info.imagem;
    classeImgEl.alt = info.nome;
    classeNomeEl.textContent = info.nome;
    classeVidaEl.textContent = `Vida base: ${info.vidaBase}`;
    classeAtaqueEl.textContent = `Ataque base: ${info.ataqueBase}`;
    classeDescricaoEl.textContent = info.descricao;
}

document.querySelector("#btn-seta-esq")!.addEventListener("click", () => {
    indiceClasse = (indiceClasse - 1 + CLASSES.length) % CLASSES.length;
    atualizarFichaClasse();
});

document.querySelector("#btn-seta-dir")!.addEventListener("click", () => {
    indiceClasse = (indiceClasse + 1) % CLASSES.length;
    atualizarFichaClasse();
});

formCadastro.addEventListener("submit", (event) => {
    event.preventDefault();

    const nome = cadastroNomeInput.value.trim();
    const id = Number(cadastroIdInput.value);
    const info = CLASSES[indiceClasse];

    if (!Number.isInteger(id) || id <= 0) {
        msgCadastroEl.textContent = "Informe um ID inteiro positivo.";
        return;
    }

    if (jogo.consultar(id) !== null) {
        msgCadastroEl.textContent = new JogadorDuplicadoError(id).message;
        return;
    }

    try {
        const jogador = info.criar(id, nome);
        const incluiu = jogo.incluir(jogador);

        if (!incluiu) {
            msgCadastroEl.textContent = new JogadorDuplicadoError(id).message;
            return;
        }

        idsSalvos.push(id);
        classesPorId.set(id, info);

        msgCadastroEl.textContent = `Salvo: ID #${jogador.id} — ${jogador.nome} (${info.nome}).`;
        cadastroNomeInput.value = "";
        cadastroIdInput.value = "";
        cadastroNomeInput.focus();
    } catch (erro) {
        msgCadastroEl.textContent = erro instanceof Error ? erro.message : "Erro ao salvar jogador.";
    }
});

atualizarFichaClasse();

// --- TELA LISTAR JOGADORES (PILHA: TOPO = MENOR ID, SEM IMAGENS) ---
const pilhaListaEl = document.querySelector<HTMLDivElement>("#pilha-lista")!;

function renderizarPilha(): void {
    pilhaListaEl.innerHTML = "";

    const jogadores = idsSalvos
        .map((id) => jogo.consultar(id))
        .filter((j): j is Jogador => j !== null)
        // Maior ID primeiro no array + column-reverse no CSS => menor ID no topo visual da pilha
        .sort((a, b) => b.id - a.id);

    if (jogadores.length === 0) {
        pilhaListaEl.innerHTML = `<div class="caixa-info">Nenhum jogador cadastrado.</div>`;
        return;
    }

    const menorId = jogadores[jogadores.length - 1].id;

    for (const j of jogadores) {
        const nomeClasse = classesPorId.get(j.id)?.nome ?? j.constructor.name;
        const ehTopo = j.id === menorId;

        const item = document.createElement("div");
        item.className = ehTopo ? "item-pilha topo-pilha" : "item-pilha";

        const texto = document.createElement("span");
        texto.textContent = `ID #${j.id} — ${j.nome} (${nomeClasse})`;
        item.appendChild(texto);

        if (ehTopo) {
            const selo = document.createElement("span");
            selo.className = "selo-topo";
            selo.textContent = "TOPO (MENOR ID)";
            item.appendChild(selo);
        }

        pilhaListaEl.appendChild(item);
    }
}

// --- TELAS DE CONSULTA DA CLASSE JOGO ---
const conteudoMaisForteEl = document.querySelector<HTMLDivElement>("#conteudo-mais-forte")!;
const conteudoContarVivosEl = document.querySelector<HTMLDivElement>("#conteudo-contar-vivos")!;

function renderizarMaisForte(): void {
    const forte = jogo.consultarMaisForte();
    if (!forte) {
        conteudoMaisForteEl.textContent = "Nenhum jogador vivo cadastrado.";
        return;
    }
    const nomeClasse = classesPorId.get(forte.id)?.nome ?? forte.constructor.name;
    conteudoMaisForteEl.innerHTML = `
        <strong>${forte.nome}</strong> (ID #${forte.id})<br>
        Classe: <strong>${nomeClasse}</strong> | Força de ataque: <strong>${forte.forcaAtaque}</strong>
    `;
}

function renderizarContarVivos(): void {
    const vivos = jogo.contarJogadoresVivos();
    conteudoContarVivosEl.innerHTML = `
        Jogadores vivos: <strong>${vivos}</strong>
    `;
}

// --- TELA DE PREPARAR BATALHA & ARENA ---
const selectJogador1 = document.querySelector<HTMLSelectElement>("#select-jogador-1")!;
const selectJogador2 = document.querySelector<HTMLSelectElement>("#select-jogador-2")!;
const msgPrepararEl = document.querySelector<HTMLParagraphElement>("#msg-preparar")!;

const arenaTituloEl = document.querySelector<HTMLHeadingElement>("#arena-titulo")!;
const arenaStatusEl = document.querySelector<HTMLParagraphElement>("#arena-status")!;
const arenaVencedorEl = document.querySelector<HTMLDivElement>("#arena-vencedor")!;
const arenaLogEl = document.querySelector<HTMLDivElement>("#arena-log")!;

const btnAcaoTurno = document.querySelector<HTMLButtonElement>("#btn-acao-turno")!;
const btnAcaoAutomatico = document.querySelector<HTMLButtonElement>("#btn-acao-automatico")!;
const btnReiniciarLuta = document.querySelector<HTMLButtonElement>("#btn-reiniciar-luta")!;
const btnMudarDupla = document.querySelector<HTMLButtonElement>("#btn-mudar-dupla")!;
const btnOutroModo = document.querySelector<HTMLButtonElement>("#btn-outro-modo")!;

let idComb1: number | null = null;
let idComb2: number | null = null;
let idVez: number | null = null;
let idAlvo: number | null = null;
let modoSelecionado: ModoJogo = "turno";
let encerrada = false;

function lerEfeitos(jogador: Jogador): EfeitoInfo[] {
    const comEfeitos = jogador as Jogador & { obterEfeitosAtivos?: () => EfeitoInfo[] };
    return typeof comEfeitos.obterEfeitosAtivos === "function" ? comEfeitos.obterEfeitosAtivos() : [];
}

function renderizarSelecaoDupla(): void {
    msgPrepararEl.textContent = "";
    const jogadores = idsSalvos
        .map((id) => jogo.consultar(id))
        .filter((j): j is Jogador => j !== null);

    selectJogador1.innerHTML = "";
    selectJogador2.innerHTML = "";

    for (const j of jogadores) {
        const nomeClasse = classesPorId.get(j.id)?.nome ?? j.constructor.name;
        const rotulo = `ID #${j.id} — ${j.nome} (${nomeClasse})`;

        const op1 = document.createElement("option");
        op1.value = String(j.id);
        op1.textContent = rotulo;
        selectJogador1.appendChild(op1);

        const op2 = document.createElement("option");
        op2.value = String(j.id);
        op2.textContent = rotulo;
        selectJogador2.appendChild(op2);
    }

    if (jogadores.length >= 2) {
        selectJogador1.value = String(jogadores[0].id);
        selectJogador2.value = String(jogadores[1].id);
    }
}

function logar(texto: string, estilo: "padrao" | "efeito" | "expiracao" | "vitoria" = "padrao"): void {
    const div = document.createElement("div");
    div.className = estilo === "padrao" ? "log-item" : `log-item ${estilo}`;
    div.textContent = texto;
    arenaLogEl.appendChild(div);
    arenaLogEl.scrollTop = arenaLogEl.scrollHeight;
}

function formatarEfeitos(efeitos: EfeitoInfo[]): string {
    if (efeitos.length === 0) return "Sem efeitos ativos";
    return efeitos
        .map((e) => `${e.nome} (${e.duracao} ${e.duracao === 1 ? "turno" : "turnos"})`)
        .join(" | ");
}

function atualizarCartao(slot: 1 | 2, jogador: Jogador, eDaVez: boolean): void {
    const info = classesPorId.get(jogador.id);
    const img = document.querySelector<HTMLImageElement>(`#arena-img-${slot}`)!;
    const nomeEl = document.querySelector<HTMLHeadingElement>(`#arena-nome-${slot}`)!;
    const classeEl = document.querySelector<HTMLParagraphElement>(`#arena-classe-${slot}`)!;
    const vidaEl = document.querySelector<HTMLParagraphElement>(`#arena-vida-${slot}`)!;
    const extraEl = document.querySelector<HTMLParagraphElement>(`#arena-extra-${slot}`)!;
    const efeitosEl = document.querySelector<HTMLDivElement>(`#arena-efeitos-${slot}`)!;
    const cardEl = document.querySelector<HTMLElement>(`#arena-card-${slot}`)!;

    img.src = info ? info.imagem : "imagens/ladino.png";
    img.alt = info ? info.nome : jogador.nome;
    nomeEl.textContent = `${jogador.nome} (#${jogador.id})`;
    classeEl.textContent = info ? info.nome : jogador.constructor.name;
    vidaEl.textContent = `Vida: ${jogador.vida}`;

    if (jogador instanceof Mago) {
        extraEl.textContent = `Mana: ${jogador.mana}`;
    } else if (jogador instanceof Duelista) {
        extraEl.textContent = `Combo: ${jogador.combo}`;
    } else {
        extraEl.textContent = `Ataque: ${jogador.forcaAtaque}`;
    }

    efeitosEl.textContent = formatarEfeitos(lerEfeitos(jogador));
    cardEl.classList.toggle("vez-ativa", eDaVez && !encerrada);
}

function atualizarArena(): void {
    if (idComb1 === null || idComb2 === null) return;
    const j1 = jogo.consultar(idComb1);
    const j2 = jogo.consultar(idComb2);
    if (!j1 || !j2) return;

    atualizarCartao(1, j1, idVez === j1.id);
    atualizarCartao(2, j2, idVez === j2.id);
}

function registrarMudancasEfeitos(
    jogador: Jogador,
    antes: EfeitoInfo[],
    depois: EfeitoInfo[],
    mostrarDuracaoRestante: boolean
): void {
    const anteriorPorNome = new Map<string, number>();
    for (const e of antes) {
        anteriorPorNome.set(e.nome, e.duracao);
    }

    const depoisPorNome = new Map<string, number>();
    for (const e of depois) {
        depoisPorNome.set(e.nome, e.duracao);
    }

    for (const atual of depois) {
        const duracaoAnterior = anteriorPorNome.get(atual.nome);
        if (duracaoAnterior === undefined) {
            logar(
                `Efeito aplicado em ${jogador.nome}: ${atual.nome} — duração: ${atual.duracao} ${atual.duracao === 1 ? "turno" : "turnos"}.`,
                "efeito"
            );
        } else if (atual.duracao > duracaoAnterior) {
            logar(
                `Efeito renovado em ${jogador.nome}: ${atual.nome} — nova duração: ${atual.duracao} ${atual.duracao === 1 ? "turno" : "turnos"}.`,
                "efeito"
            );
        }
    }

    for (const antigo of antes) {
        if (!depoisPorNome.has(antigo.nome)) {
            logar(`Efeito expirado em ${jogador.nome}: ${antigo.nome}.`, "expiracao");
        }
    }

    if (mostrarDuracaoRestante && depois.length > 0) {
        logar(`Duração atual em ${jogador.nome}: ${formatarEfeitos(depois)}.`, "efeito");
    }
}

function checarVencedor(): boolean {
    if (idComb1 === null || idComb2 === null) return false;
    const j1 = jogo.consultar(idComb1);
    const j2 = jogo.consultar(idComb2);
    if (!j1 || !j2) return false;

    if (!j1.estaVivo() || !j2.estaVivo()) {
        encerrada = true;
        const vencedor = j1.estaVivo() ? j1 : j2;
        const msg = `Vencedor: ${vencedor.nome} (ID #${vencedor.id})!`;

        arenaVencedorEl.textContent = msg;
        arenaVencedorEl.classList.remove("oculto");
        arenaStatusEl.textContent = "Batalha encerrada.";
        btnAcaoTurno.disabled = true;
        btnAcaoAutomatico.disabled = true;

        logar(msg, "vitoria");
        atualizarArena();
        return true;
    }
    return false;
}

function configurarBotoesModo(): void {
    btnAcaoTurno.classList.toggle("oculto", modoSelecionado !== "turno");
    btnAcaoAutomatico.classList.toggle("oculto", modoSelecionado !== "automatico");
}

function entrarNaArena(modo: ModoJogo): void {
    const id1 = Number(selectJogador1.value);
    const id2 = Number(selectJogador2.value);

    const j1 = jogo.consultar(id1);
    const j2 = jogo.consultar(id2);

    if (!j1 || !j2) {
        msgPrepararEl.textContent = "Selecione dois jogadores cadastrados.";
        return;
    }

    if (j1.id === j2.id) {
        msgPrepararEl.textContent = new BatalhaInvalidaError("Um jogador não pode lutar contra si mesmo.").message;
        return;
    }

    if (!j1.estaVivo() || !j2.estaVivo()) {
        msgPrepararEl.textContent = new BatalhaInvalidaError("Ambos os jogadores precisam estar vivos.").message;
        return;
    }

    idComb1 = j1.id;
    idComb2 = j2.id;
    idVez = j1.id;
    idAlvo = j2.id;
    modoSelecionado = modo;
    encerrada = false;

    arenaLogEl.innerHTML = "";
    arenaVencedorEl.classList.add("oculto");
    arenaVencedorEl.textContent = "";

    arenaTituloEl.textContent = modo === "turno" ? "Arena — Duelo por Turnos" : "Arena — Batalha Automática";
    configurarBotoesModo();
    btnAcaoTurno.disabled = false;
    btnAcaoAutomatico.disabled = false;

    logar(`Início: ${j1.nome} (#${j1.id}) VS ${j2.nome} (#${j2.id}).`);
    arenaStatusEl.textContent = modo === "turno"
        ? `Vez de ${j1.nome} (#${j1.id}).`
        : "Clique em Iniciar Batalha Automática para rodar o duelo.";

    atualizarArena();
    mostrarTela("tela-arena");
}

document.querySelector("#btn-modo-turno")!.addEventListener("click", () => entrarNaArena("turno"));
document.querySelector("#btn-modo-automatico")!.addEventListener("click", () => entrarNaArena("automatico"));

btnAcaoTurno.addEventListener("click", () => {
    if (encerrada || idVez === null || idAlvo === null) return;
    const vez = jogo.consultar(idVez);
    const alvo = jogo.consultar(idAlvo);
    if (!vez || !alvo) return;

    const efeitosVezAntes = lerEfeitos(vez);
    const efeitosAlvoAntes = lerEfeitos(alvo);

    const relato = jogo.duelarTurno(vez.id, alvo.id);
    logar(relato);

    const efeitosVezDepois = lerEfeitos(vez);
    const efeitosAlvoDepois = lerEfeitos(alvo);

    registrarMudancasEfeitos(alvo, efeitosAlvoAntes, efeitosAlvoDepois, false);
    registrarMudancasEfeitos(vez, efeitosVezAntes, efeitosVezDepois, true);

    atualizarArena();

    if (!checarVencedor()) {
        idVez = alvo.id;
        idAlvo = vez.id;
        arenaStatusEl.textContent = `Vez de ${alvo.nome} (#${alvo.id}).`;
        atualizarArena();
    }
});

btnAcaoAutomatico.addEventListener("click", () => {
    if (encerrada || idComb1 === null || idComb2 === null) return;
    const j1 = jogo.consultar(idComb1);
    const j2 = jogo.consultar(idComb2);
    if (!j1 || !j2) return;

    btnAcaoAutomatico.disabled = true;

    const relatos = jogo.batalharAutomatico(j1.id, j2.id);
    for (const linha of relatos) {
        const ehVitoria = linha.toLowerCase().includes("venceu");
        logar(linha, ehVitoria ? "vitoria" : "padrao");
    }

    const ef1 = lerEfeitos(j1);
    const ef2 = lerEfeitos(j2);
    if (ef1.length > 0) {
        logar(`Efeitos restantes em ${j1.nome}: ${formatarEfeitos(ef1)}.`, "efeito");
    }
    if (ef2.length > 0) {
        logar(`Efeitos restantes em ${j2.nome}: ${formatarEfeitos(ef2)}.`, "efeito");
    }

    atualizarArena();
    checarVencedor();
});

btnReiniciarLuta.addEventListener("click", () => {
    if (idComb1 === null || idComb2 === null) return;
    const j1 = jogo.consultar(idComb1);
    const j2 = jogo.consultar(idComb2);
    if (!j1 || !j2) return;

    if (!j1.estaVivo() || !j2.estaVivo()) {
        logar("Um dos combatentes já está sem vida. Use 'Mudar a Dupla' para escolher combatentes vivos.");
        return;
    }

    encerrada = false;
    idVez = j1.id;
    idAlvo = j2.id;
    arenaVencedorEl.classList.add("oculto");
    arenaVencedorEl.textContent = "";
    arenaLogEl.innerHTML = "";
})
