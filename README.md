
# MerelyMortals_projeto

## Identificação

### Nome do Jogo:
MerelyMortals

### Integrantes da equipe:
| Github | Integrantes |
| :--- | :--- |
| kroniosousa15-source | Luiz Gustavo | 
| johtage | João Gabriel | 
| Brunnobyte | Brunno | 
| pierregomes-js | Pierre Gomes |


## Descrição

Descrição

Merely Mortals é uma arena de batalha por turnos feita em TypeScript, HTML e CSS. O jogador cadastra personagens de classes diferentes e os coloca para lutar em três modos de jogo. Todas as regras ficam em classes de orientação a objetos (herança, polimorfismo e encapsulamento), e a interface web apenas exibe o resultado.

### Jogadores

| Classe | Vida | Ataque | Mecânica |
| :--- | :---: | :---: | :--- |
| Guerreiro | 100 | 20 | Soma um bônus de ataque (+5) em cada golpe. |
| Mago | 100 | 15 | Começa com 50 de mana. Com 10 de mana ou mais ataca duas vezes e gasta 10; sem mana ataca uma vez. Pode recuperar mana. |
| Duelista | 100 | 20 | Cada golpe aumenta o combo (+2, máximo 10), que soma dano. Tem 25% de chance de esquivar. Perde o combo ao receber dano ou errar. |
| Ladino | 100 | 20 | 40% de chance de aplicar Sangramento (5 de dano por turno do alvo, por 3 turnos). |
| Majin | 100 | 20 | Após atacar um alvo vivo, 30% de chance de aplicar Amedrontar ou Corrupção por 3 turnos. |
### Modos de Batalha

1) **DUELO POR TURNOS:** os dois jogadores alternam ações (Atacar ou Recuperar Vida; o Mago também pode Recuperar Mana) até um cair.

2) **BATALHA AUTOMÁTICA:** o duelo roda sozinho, e cada classe escolhe a própria ação (por exemplo, o Mago recupera mana quando está sem).

3) **TORNEIO:** todos os jogadores cadastrados lutam em chaves, em pares, e os vencedores avançam de fase até sobrar um campeão. Com número ímpar de jogadores, um deles avança direto. A tela mostra o resultado de cada chave.

### Recursos Adicionais

-> Placar com o jogador de mais vitórias.
-> Listagem de jogadores (pilha, com o menor ID no topo) e contagem de jogadores vivos.
-> Mensagens de erro na tela para ID duplicado, jogador inexistente, batalha inválida e torneio com menos de 2 jogadores.
-> 18 testes automatizados.



## Funcionalidades

-> Cadastrar jogador (escolhendo classe, nome e ID).
-> Listar jogadores cadastrados.
-> Preparar e executar batalhas em três modos (duelo por turnos, automática e torneio).
-> Efeitos temporários com duração (Amedrontar, Corrupção e Sangramento).
-> Recuperar vida e, para o Mago, recuperar mana.
-> Placar de vitórias e contagem de jogadores vivos.
-> Reiniciar a luta, trocar a dupla ou escolher outro modo sem recarregar a página.

## Diferenciais criativos

- **Sistema de efeitos extensível**: novos efeitos são subclasses de Efeito que sobrescrevem só o que mudam. O dano causado e a vida recuperada passam pela cadeia de efeitos ativos, então efeitos como Amedrontar e Corrupção alteram qualquer personagem sem mudar o código dele.
- **Personagens com mecânicas próprias**: o Mago administra mana, o Duelista constrói combo e esquiva, o Ladino aplica sangramento e o Majin lança maldições (Amedrontar ou Corrupção), ambos por sorteio.
- **Modo automático por polimorfismo**: cada classe decide a própria ação (agirAutomatico), sem condicionais por tipo espalhadas pelo Jogo.
Regras separadas da interface: os modos retornam o relato em texto, o que facilita exibi-lo na tela e testá-lo sem navegador.

## Contribuições
### Configuração inicial do projeto

**Responsável: Luiz Gustavo de Sousa**

Durante esta etapa, foram realizadas as seguintes atividades:

- Clonei o repositório do GitHub para o ambiente local.
- Configurei o Git no computador.
- Instalei as dependências do projeto utilizando `npm install`.
- Organizei os arquivos iniciais do projeto.
- Criei o arquivo `.gitignore`, configurado para ignorar as pastas `node_modules/` e `dist/`.
- Adicionei o arquivo `package-lock.json` ao repositório.
- Realizei commits e enviei as alterações ao GitHub utilizando `git push`.
- Atualizei a Issue correspondente, registrando as atividades realizadas.
- Executei `npm run build` e verifiquei que a compilação do TypeScript ocorreu sem erros.

**Resultado:** a estrutura inicial foi configurada e o ambiente ficou preparado para a continuidade do desenvolvimento pela equipe.

Desenvolvimento e inclusão das imagens dos personagens

Durante esta etapa, foram realizadas as seguintes atividades:

- Adicionei as imagens dos personagens Guerreiro, Duelista e Majin à pasta `imagens/` do projeto.
- Atualizei o arquivo `src/main.ts` para configurar e utilizar as imagens dos novos personagens.
- Verifiquei os caminhos das imagens e corrigi os problemas encontrados.
- Executei o projeto localmente utilizando o servidor HTTP para testar o funcionamento.
- Testei a exibição das imagens na tela de cadastro dos personagens.
- Criei a branch `feat/imagens-personagens` para organizar as alterações. d
- Realizei o commit `Adiciona imagens dos personagens`.
- Enviei as alterações ao GitHub utilizando `git push`.
- Criei o Pull Request #19 e realizei sua integração à branch principal (`main`).

**Resultado:** as imagens das classes Guerreiro, Duelista e Majin foram adicionadas ao projeto e integradas ao repositório principal, permitindo sua utilização na interface do sistema.

**Responsável: Pierre Gomes**
- Codificação de 4 exceções personalizadas, como `InstanciaInvalidaError` e `JogadorInexistenteError`
- Criação de uma base para Boss e suas alocações
- Contribuição na documentação do `README`
- Planejamento e fornecimento de ideias, como em sugerir funcionalidades, modos de batalha e jogadores novos.
- Criação dos diagrama de classe do arquivo `diagrama.plantuml`

**Modos de batalha: duelo e automático**

**Responsável: Brunno Sampaio de Araujo Soares**

- Criei o modo Duelo, executável inteiro (duelar) ou turno a turno (duelarTurno).
- Criei o modo Batalha automática (batalharAutomatico), que reaproveita o duelo com cada personagem escolhendo a ação sozinho.
- Adicionei agirAutomatico em Jogador e a sobrescrita no Mago, que recupera mana quando está sem.
- Unifiquei o turno dos modos em um único método (executarTurno), evitando código duplicado, e fiz o batalhar original usá-lo.
- Passei a usar JogadorInexistenteError e BatalhaInvalidaError nos modos, com mensagens para a interface.
- Corrigi um erro de compilação no Mago.ts (chave de fechamento faltando) encontrado com npx tsc --noEmit.

**Novos personagens, efeitos e modo Torneio**

Responsável: **João Gabriel Dos Santos Ferreira Sudário**

- Criei os personagens Duelista, Ladino e Majin, com mecânicas próprias (combo e esquiva, sangramento e maldições por sorteio).
- Criei o sistema de efeitos (Efeito, Amedrontar, Corrupcao, Sangramento), em que o dano e a cura passam pela cadeia de efeitos ativos, e a renovação de duração em vez de somar.
- Implementei o sorteio injetável nos personagens, que torna as mecânicas aleatórias testáveis.
- Integrei a base do exercício de POO (Jogador, Guerreiro, Mago e Jogo) ao repositório do grupo, resolvendo os conflitos de merge e preservando o trabalho dos colegas.
- Criei o modo Torneio (torneio()), com fases, avanço direto para número ímpar e desempate por vida, e o botão e a tela do torneio na interface.
- Escrevi os 18 testes automatizados (src/testes/testes.ts).
- Corrigi o registro de vitórias na batalha automática.
<!-- ============ 4) SUA PARTE EM "Utilização de IA" (AJUSTE o prompt ao que você realmente escreveu) ============ -->

Responsável: João Gabriel

Ferramenta utilizada: Claude (Anthropic)

Exemplo 1: Efeito Corrupção e o sorteio do Majin

Prompt: pedi ajuda para fazer o Majin aplicar Amedrontar ou Corrupção com 30% de chance e perguntei por que o efeito nunca era aplicado.
Resultado e validação: a IA apontou que eu comparava a função de sorteio (this._sorteio < 0.3) em vez do resultado dela, e que eu passava texto no lugar de um objeto de efeito. Corrigi para this._sorteio() < 0.3 e new Amedrontar(3). Validei compilando com tsc e, depois, com os testes automatizados que fixam o sorteio (sequência 0.1 e 0.2 gera Amedrontar; 0.1 e 0.9 gera Corrupção).

Exemplo 2: Sangramento do Ladino

Prompt: mostrei o código do Ladino e perguntei por que o alvo não sofria sangramento.
Resultado e validação: a IA explicou que o código usava this.estaVivo() (o atacante) em vez de alvo.estaVivo() e this.aplicarEfeito em vez de alvo.aplicarEfeito. Corrigi e confirmei no teste automático: o alvo sofre 15 de dano, fica com 1 efeito, perde mais 5 ao agir e a duração cai de 3 para 2.

## Utilização de IA

Utilização de Inteligência Artificial como ferramenta de apoio

Responsável: Luiz Gustavo de Sousa

Durante o desenvolvimento do projeto Arena de Batalha 2.0, utilizei o ChatGPT (OpenAI) como ferramenta de apoio e orientação.

A inteligência artificial auxiliou nas seguintes atividades:

Orientações sobre a utilização do Git e GitHub.

Explicações sobre comandos do terminal e procedimentos de versionamento.

Auxílio na configuração do ambiente com Node.js, npm e TypeScript.

Orientações para criação e organização dos arquivos do projeto.

Explicações sobre commits, push, branches, Pull Requests e atualização de Issues.

Auxílio na configuração dos caminhos das imagens dos personagens no arquivo src/main.ts.

Orientações para organizar e adicionar as imagens das classes Guerreiro, Duelista e Majin.

Apoio na identificação e correção de problemas relacionados ao carregamento das imagens.

Orientações para executar o projeto localmente e testar seu funcionamento no navegador.

Explicações sobre trechos de código e funcionalidades do sistema.

Ferramenta utilizada: ChatGPT, desenvolvido pela OpenAI.

Observação: a IA foi utilizada como ferramenta de apoio, explicação e orientação. As alterações no código, os comandos, os testes e os procedimentos no GitHub foram executados e verificados por mim no ambiente de desenvolvimento.

** Responsável: Brunno Sampaio **

** Ferramenta utilizada: Claude (Anthropic).**

**Utilizado para a seguinte atividade: lógica de duelo**
- Prompt: perguntei como organizar a ordem de ação e o encerramento de um turno no meu
  sistema de duelo, buscando orientação sobre a lógica.
- Resultado e validação: usei a explicação como referência para ajustar meu código. Compilei
  com `npx tsc --noEmit` e testei os casos de vitória, derrota e erros para confirmar que a
  lógica estava funcionando corretamente. O código foi implementado e testado por mim.

**Responsável: João Gabriel**

**Ferramenta utilizada: Claude (Anthropic)**

**Exemplo 1:** Erros de digitação e/ou lógica

**Prompt:** pedi ajuda na identificação de erros de ocultos(lógica), por exemplo: O Majin deveria aplicar Amedrontar ou Corrupção com 30% de chance,mas o efeito nunca era aplicado.

**Resultado e validação:** a IA apontou que eu comparava a função de sorteio (this._sorteio < 0.3) em vez do resultado dela, e que eu passava texto no lugar de um objeto de efeito. Corrigi para this._sorteio() < 0.3 e new Amedrontar(3). Validei compilando com tsc e, depois, com os testes automatizados que fixam o sorteio (sequência 0.1 e 0.2 gera Amedrontar; 0.1 e 0.9 gera Corrupção).

**Ferramenta utilizada: Gemini (Google)**

**Exemplo 2:** Integração entre main/html e testes

**Prompt:** Juntamente dos códigos(typescript) de todas as classes, apresentei o que deveria cada botão deveria fazer e o que cada tela mostra:
Estou desenvolvendo um RPG de turno em TypeScript e HTML/CSS ("Merely Mortals"), rodando com npm run dev. Quero que você continue a partir do estado atual do projeto, respeitando todas as especificações abaixo sem quebrar o que já foi feito:
Identidade Visual e Estrutura de Telas:
Tela inicial estilo REDD: fundo escuro atmosférico com gradiente e névoa/nuvens suaves, título centralizado ("A Jornada de MERELY MORTALS") e botões limpos empilhados verticalmente no centro, cada um navegando para a sua tela com botão de voltar.
Telas do sistema:
1) Início;
Cadastrar Jogador: carrossel com setas esquerda e direita exibindo imagem da classe, nome, vida base, ataque base e descrição da mecânica, além de inputs para Nome e ID para salvar na classe Jogo.
Listar Jogadores: pilha visual (flex-direction: column-reverse com ordenação por ID) sem imagens, exibindo apenas ID, Nome e Classe, onde o topo representa o jogador de menor ID.
Mais Vitórias: exibe o jogador com mais vitórias registradas (vitorias / consultarMaisVitorioso()), substituindo a exibição anterior de jogador mais forte (sem zerar vitórias ao reviver).
Contar Jogadores vivos: exibe a quantidade de jogadores vivos (contarJogadoresVivos()).
2) Preparar Batalha; seleção de dois combatentes (Combatente 1 e Combatente 2) e escolha entre apenas os dois modos existentes na classe Jogo: Duelo por Turnos (duelarTurno) e Batalha Automática (batalharAutomatico).
3) Arena de Batalha; exibe cards dos combatentes com imagem, vida, recurso/status específico da classe (ex.: mana para Mago, combo para Duelista, ataque para os demais) e efeitos ativos; log detalhado de ações e efeitos; botões pós-luta para Reiniciar Batalha, Mudar a Dupla e Escolher Outro Modo de Jogo.
Regras de Combate:
Reviver / Restauração automática; Jogador.limparEfeitos() limpa _efeitos; Jogo.reviver(jogador) limpa os efeitos e restaura a vida para 100. Quando qualquer combatente morre na batalha, o combate encerra, anuncia o vencedor e chama reviver automaticamente para ambos os jogadores (também restaurando ambos ao reiniciar a luta).
Turno Manual; em cada turno, o jogador ativo pode escolher Atacar ou Recuperar Vida, e o botão Recuperar Mana aparece apenas quando o combatente da vez for Mago (chamando jogo.recuperarMana(id, valor)).
Batalha Automática; Deve usar decisão probabilística com (Math.random()) considerando vida baixa (com maior urgência quando muito baixa), pouca mana em Mago (menor que 10) e ataque normal, alternando escolhas de forma natural.
Efeitos; registrar aplicações, renovações, duração restante e expirações de efeitos no log da arena.

**Resultado e validação:** a IA gerou a base do html mais sofisticado envolvido no processo, me auxiliando com explicações sempre que desejei ou precisei alterar/corrigir erros cometidos por mim durante o processo de compilação e inserção dos códigos junto à base em html.
## Execução

**Pré-requisito: Node.js instalado.**

**Passos:**
git clone https://github.com/johtage/MerElyMortals_projeto.git
cd MerElyMortals_projeto
npm install
npm run build      # compila o TypeScript para a pasta dist/
npm test           # compila e roda os 18 testes automatizados

**Para jogar**, sirva a pasta do projeto com um servidor HTTP local (necessário por causa dos módulos ES) e abra a página:

npx http-server.

Depois acesse o endereço mostrado no terminal (geralmente http://localhost:8080).

## Publicação
