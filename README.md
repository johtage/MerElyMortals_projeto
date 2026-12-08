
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

### Jogadores

### Modos de Batalha

### Recursos Adicionais



## Funcionalidades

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
- Criei a branch `feat/imagens-personagens` para organizar as alterações.
- Realizei o commit `Adiciona imagens dos personagens`.
- Enviei as alterações ao GitHub utilizando `git push`.
- Criei o Pull Request #19 e realizei sua integração à branch principal (`main`).

**Resultado:** as imagens das classes Guerreiro, Duelista e Majin foram adicionadas ao projeto e integradas ao repositório principal, permitindo sua utilização na interface do sistema.

**Responsável: Pierre Gomes**
- Codificação de 4 exceções personalizadas, como `InstanciaInvalidaError` e `JogadorInexistenteError`
- Criação de uma base para Boss e suas alocações
- Contribuição na documentação do `README`
- Planejamento e fornecimento de ideias, como em sugerir funcionalidades, modos de batalha e jogadores novos.

**Modos de batalha: duelo e automático**

**Responsável: Brunno Sampaio de Araujo Soares**

- Criei o modo Duelo, executável inteiro (duelar) ou turno a turno (duelarTurno).
- Criei o modo Batalha automática (batalharAutomatico), que reaproveita o duelo com cada personagem escolhendo a ação sozinho.
- Adicionei agirAutomatico em Jogador e a sobrescrita no Mago, que recupera mana quando está sem.
- Unifiquei o turno dos modos em um único método (executarTurno), evitando código duplicado, e fiz o batalhar original usá-lo.
- Passei a usar JogadorInexistenteError e BatalhaInvalidaError nos modos, com mensagens para a interface.
- Corrigi um erro de compilação no Mago.ts (chave de fechamento faltando) encontrado com npx tsc --noEmit.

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

**Responsável: Brunno Sampaio **

**Ferramenta utilizada: **Claude (Anthropic).**

**Utilizado para a seguinte atividade: lógica de duelo**
- Prompt: perguntei como organizar a ordem de ação e o encerramento de um turno no meu
  sistema de duelo, buscando orientação sobre a lógica.
- Resultado e validação: usei a explicação como referência para ajustar meu código. Compilei
  com `npx tsc --noEmit` e testei os casos de vitória, derrota e erros para confirmar que a
  lógica estava funcionando corretamente. O código foi implementado e testado por mim.

## Execução

## Publicação
