import { Jogo } from "./jogo/Jogo.js";
import { Guerreiro } from "./personagens/Guerreiro.js";
import { Mago } from "./personagens/Mago.js";
import type { Jogador } from "./personagens/Jogador.js";

console.log("Merely Mortals");

// Cria o jogo e cadastra os dois combatentes
const jogo = new Jogo();
const guerreiro = new Guerreiro(1, "Guerreiro", 100, 15, 5);
const mago = new Mago(2, "Mago", 100, 10, 50);
jogo.incluir(guerreiro);
jogo.incluir(mago);

// Pega os elementos do HTML
const btnIniciar = document.querySelector<HTMLButtonElement>("#btn-iniciar")!;
const btnAtacar = document.querySelector<HTMLButtonElement>("#btn-atacar")!;
const status = document.querySelector<HTMLParagraphElement>(".status")!;
const historico = document.querySelector<HTMLElement>(".historico")!;

// Guarda de quem é a vez
let atacante: Jogador = guerreiro;
let alvo: Jogador = mago;

// Mostra o nome e a vida de um combatente no cartão dele
function mostrarCombatente(idCartao: string, jogador: Jogador): void {
    const cartao = document.querySelector(`#${idCartao}`)!;
    cartao.querySelector("h3")!.textContent = jogador.nome;
    cartao.querySelector("p")!.textContent = "Pronto para lutar!";
    cartao.querySelector(".vida")!.textContent = `Vida: ${jogador.vida}`;
}

// O que acontece ao clicar em "Iniciar batalha"
btnIniciar.addEventListener("click", () => {
    mostrarCombatente("personagem-1", guerreiro);
    mostrarCombatente("personagem-2", mago);
    status.textContent = `A batalha começou! Vez de ${atacante.nome}.`;
    historico.querySelector("p")!.textContent = "A batalha começou!";
    btnIniciar.disabled = true;
    btnAtacar.disabled = false;
});

// Adiciona uma linha no histórico
function registrar(mensagem: string): void {
    const linha = document.createElement("p");
    linha.textContent = mensagem;
    historico.appendChild(linha);
}

// O que acontece ao clicar em "Atacar": um turno por clique
btnAtacar.addEventListener("click", () => {
    registrar(jogo.duelarTurno(atacante.id, alvo.id));
    mostrarCombatente("personagem-1", guerreiro);
    mostrarCombatente("personagem-2", mago);

    if (!guerreiro.estaVivo() || !mago.estaVivo()) {
        const vencedor = guerreiro.estaVivo() ? guerreiro : mago;
        status.textContent = `${vencedor.nome} venceu a batalha!`;
        btnAtacar.disabled = true;
        return;
    }

    // Passa a vez para o outro
    [atacante, alvo] = [alvo, atacante];
    status.textContent = `Vez de ${atacante.nome}.`;
});

// Libera o botão quando o código termina de carregar
btnIniciar.disabled = false;