
import { Jogo } from "./jogo/Jogo.js";
import { Ladino } from "./personagens/Ladino.js";
import { Mago } from "./personagens/Mago.js";
import type { Jogador } from "./personagens/Jogador.js";

console.log("Merely Mortals");

// Cria o jogo e cadastra os combatentes
const jogo = new Jogo();

const ladino = new Ladino(1, "Ladino", 100, 15);
const mago = new Mago(2, "Mago", 100, 10, 50);

jogo.incluir(ladino);
jogo.incluir(mago);

// Elementos do HTML
const btnIniciar = document.querySelector<HTMLButtonElement>("#btn-iniciar")!;
const btnAtacar = document.querySelector<HTMLButtonElement>("#btn-atacar")!;
const status = document.querySelector<HTMLParagraphElement>(".status")!;
const historico = document.querySelector<HTMLElement>(".historico")!;

// Controle dos turnos
let atacante: Jogador = ladino;
let alvo: Jogador = mago;

// Atualiza os cartões dos personagens
function mostrarCombatente(idCartao: string, jogador: Jogador): void {
    const cartao = document.querySelector(`#${idCartao}`)!;

    cartao.querySelector("h3")!.textContent = jogador.nome;
    cartao.querySelector("p")!.textContent = "Pronto para lutar!";
    cartao.querySelector(".vida")!.textContent = `Vida: ${jogador.vida}`;
}

// Registra mensagens no histórico
function registrar(mensagem: string): void {
    const linha = document.createElement("p");
    linha.textContent = mensagem;
    historico.appendChild(linha);
}

// Inicia a batalha
btnIniciar.addEventListener("click", () => {
    mostrarCombatente("personagem-1", ladino);
    mostrarCombatente("personagem-2", mago);

    status.textContent = `A batalha começou! Vez de ${atacante.nome}.`;

    historico.innerHTML = "<h2>Histórico da batalha</h2>";
    registrar("Ladino VS Mago: a batalha começou!");

    btnIniciar.disabled = true;
    btnAtacar.disabled = false;
});

// Executa um ataque por clique
btnAtacar.addEventListener("click", () => {
    registrar(jogo.duelarTurno(atacante.id, alvo.id));

    mostrarCombatente("personagem-1", ladino);
    mostrarCombatente("personagem-2", mago);

    if (!ladino.estaVivo() || !mago.estaVivo()) {
        const vencedor = ladino.estaVivo() ? ladino : mago;

        status.textContent = `${vencedor.nome} venceu a batalha!`;

        registrar(status.textContent);

        btnAtacar.disabled = true;
        return;
    }

    // Alterna o atacante
    [atacante, alvo] = [alvo, atacante];

    status.textContent = `Vez de ${atacante.nome}.`;
});

// Libera o botão de início
btnIniciar.disabled = false;
