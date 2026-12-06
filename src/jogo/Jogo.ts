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

    // incluir(jogador: Jogador): void{
    //     for(const j of this._jogadores){
    //         if(j.id === jogador.id){
    //             throw new JogadorDuplicadoError(j.id);
    //         }
    //     }
    //     this._jogadores.push(jogador);
    // }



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

    // excluir(id: number): void{
    //     const posicao = this._jogadores.findIndex(j => j.id === id);
    //     if(posicao === -1){
    //         throw new JogadorInexistenteError(id);
    //     }
    //     this._jogadores.splice(posicao, 1);
    // }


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
        atacante.atacar(adversario);
        atacante.finalizarAcao();
    }

    // batalhar(idAtacante: number, idAdversario: number): void{
    //     const atacante = this.consultar(idAtacante);
    //     const adversario = this.consultar(idAdversario);

    //     if(atacante === null || adversario === null){
    //         throw new BatalhaInvalidaError();
    //     }
    //     if(atacante.id === adversario.id){
    //         throw new BatalhaInvalidaError();
    //     }
    //     if(!atacante.estaVivo() || !adversario.estaVivo()){
    //         throw new BatalhaInvalidaError();          
    //     }
    //     atacante.atacar(adversario);
    //     atacante.finalizarAcao();
    // }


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
