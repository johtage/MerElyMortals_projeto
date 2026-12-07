import {Jogador} from "../personagens/Jogador"
import {Guerreiro} from "../personagens/Guerreiro"
import {Mago} from "../personagens/Mago"


export class Jogo{
    private _jogadores: Jogador[] = [];


    incluir(jogador: Jogador): boolean{
        for(const j of this._jogadores){
            if(j.id === jogador.id){
                return false;
            }
        }
        this._jogadores.push(jogador);
        return true;
    }


    consultar(id: number): Jogador | null{
        for(let i = 0; i < this._jogadores.length; i++){
            if(id === this._jogadores[i].id){
                return this._jogadores[i];
            }
        }
        return null
    }


    excluir(id: number): boolean{
        const posicao = this._jogadores.findIndex(j => j.id === id);
        if(posicao === -1){
            return false;
        }
        this._jogadores.splice(posicao, 1);
        return true;
    }


    listarJogadoresVivos(): Jogador[]{
        const jogadoresVivos: Jogador[] = [];
        for(const j of this._jogadores){
            if(j.estaVivo()){
                jogadoresVivos.push(j);
            }
        }
        return jogadoresVivos;
    }


    contarJogadoresVivos(): number{
        return this.listarJogadoresVivos().length;
    }


    batalhar(idAtacante: number, idAdversario: number): void{
        const atacante = this.consultar(idAtacante);
        const adversario = this.consultar(idAdversario);
        if(atacante === null || adversario === null){
            return;
        }
        if(atacante.id === adversario.id){
            return;
        }
        if(!atacante.estaVivo() || !adversario.estaVivo()){
            return;            
        }
        if(!adversario.esquivar()){
            atacante.atacar(adversario);
        }
        else{
            atacante.aoErrar();
        }

        atacante.finalizarAcao();
    }


    recuperarMana(id: number, valor: number): void{
        const jogador = this.consultar(id);
        if (jogador instanceof Mago && jogador.estaVivo()){
            jogador.recuperarMana(valor);
        }
    }
    

    consultarMaisForte(): Jogador | null{
        let maisForte: Jogador | null = null
        for(const j of this._jogadores){
            if(!j.estaVivo()){
                continue;
            }
            if(maisForte === null || maisForte.forcaAtaque < j.forcaAtaque){
                maisForte = j;
            }
        }
        return maisForte;
    }
}

class JogadorDuplicadoError extends Error {
    constructor(id: number) {
        super(`Erro ! Jogador com id ${id} já está cadastrado.`);
        this.name = "JogadorDuplicadoError";
    }
}

class JogadorInexistenteError extends Error {
    constructor(id: number) {
        super(`Erro ! Jogador com id ${id} não foi encontrado.`);
        this.name = "JogadorInexistenteError";
    }
}

class BatalhaInvalidaError extends Error {
    constructor() {
        super(`Erro ! Batalha inválida.`);
        this.name = "BatalhaInvalidaError";
    }
}

