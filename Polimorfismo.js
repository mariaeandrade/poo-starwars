class NaveEspacial {
    #estaVoando;

    constructor(nome) {
        this.nome = nome;
        this.#estaVoando = false;
    }

    voar() {
        if (!this.#estaVoando) {
            this.#estaVoando = true;
        }
        return `${this.nome} está voando pelo espaço 🚀`;
    }

    pousar() {
        if (this.#estaVoando) {
            this.#estaVoando = false;
        }
    }

    receberInfo() {
        return this.#estaVoando ? 'Sim' : 'Não';
    }
}

class NaveJedi extends NaveEspacial {
    constructor(nome, mestre) {
        super(nome);
        this.mestre = mestre;
    }

    ativarHiperespaco() {
        return `${this.nome} entrou no hiperespaço sob o comando de ${this.mestre}`;
    }
}


class NaveSith extends NaveEspacial {
    constructor(nome, mestre) {
        super(nome);
        this.mestre = mestre;
    }

    ativarHiperespaco() {
        return `${this.nome} entrou no hiperespaço sob o comando do malvado e brabo Lorde ${this.mestre}`;
    }
}


const minhaNaveJedi = new NaveJedi('X-Wing', 'Luke');

console.log(minhaNaveJedi.voar());
console.log(minhaNaveJedi.ativarHiperespaco());

const minhaNaveSith = new NaveSith('Estrela da Morte', 'Darth Vader');

console.log("")
console.log(minhaNaveSith.voar());
console.log(minhaNaveSith.ativarHiperespaco());
