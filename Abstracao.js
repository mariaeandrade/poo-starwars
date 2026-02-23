class NaveEspacial {
    /*
    atributos
    + nome: String
    + estaVoando: Boolean
    */

    constructor(nome) {
        this.nome = nome;
        this.estaVoando = false;
    }

    /*

        constructor(nome, estaVoando) {
        this.nome = nome;
        this.estaVoando = estaVoando;
    }

    ou

      constructor(nome=null) {
        this.nome = nome;
        this.estaVoando = estaVoando;
    }
    */

    /*
    metodos
    + voar(): String
    + pousar():void
    */
    voar() {
        if (!this.estaVoando) {
            this.estaVoando = true;
        }
        return `${this.nome} está voando pelo espaço 🚀`;
    }

    pousar() {
        if (this.estaVoando) {
            this.estaVoando = false;
        }
    }
}

// Objeto (instanciando ou transformando em algo da vida real)

const minhaNave = new NaveEspacial('X-wing');


console.log(minhaNave);
console.log(minhaNave.voar())
console.log(`Está voando? ${minhaNave.estaVoando ? 'Sim' : 'Não'} `);

console.log('')

const navinha = new NaveEspacial('Millenium Falcon');

console.log(navinha);
console.log(navinha.voar());
console.log(`Está voando? ${navinha.estaVoando ? 'Sim' : 'Não'} `);
