// 1. Variáveis
let nome: string = "Maria";
let idade: number = 30;
let ativo: boolean = true;

// 2. Array
let notas: number[] = [8, 9, 10];
notas.push(7); // Adiciona um novo elemento (7) ao array
console.log(notas[0]); // Saída: 8 (acesso pelo índice)

// 3. Tupla
let aluno: [string, number] = ["João", 25];
console.log(aluno[0]); // Saída: "João"
console.log(aluno[1]); // Saída: 25
// aluno[1] = "Maria"; // Erro: Tipo 'string' não é atribuível a 'number'

// 4. Enum
enum Status {
    Pendente,
    EmAndamento,
    Concluido
}
let tarefa: Status = Status.EmAndamento;
console.log(tarefa); // Saída: 1 (valor associado a EmAndamento)

// 5. Função de Soma
function soma(a: number, b: number): number {
    return a + b;
}
console.log(soma(5, 3)); // Saída: 8

// 6. Função com Parâmetro Opcional
function saudacao(nome: string, idade?: number): string {
    return idade ? `Olá, ${nome}, você tem ${idade} anos!` : `Olá, ${nome}!`;
}
console.log(saudacao("Maria")); // Saída: "Olá, Maria!"
console.log(saudacao("João", 25)); // Saída: "Olá, João, você tem 25 anos!"

// 7. Classe Pessoa
class Pessoa {
    nome: string;
    idade: number;

    constructor(nome: string, idade: number) {
        this.nome = nome;
        this.idade = idade;
    }

    apresentar(): string {
        return `Meu nome é ${this.nome} e tenho ${this.idade} anos.`;
    }
}
const pessoa1 = new Pessoa("Carlos", 40);
console.log(pessoa1.apresentar()); // Saída: "Meu nome é Carlos e tenho 40 anos."

// 8. Modificando Acesso: Classe Conta Bancária
class ContaBancaria {
    private saldo: number;

    constructor(saldoInicial: number) {
        this.saldo = saldoInicial;
    }

    depositar(valor: number): void {
        this.saldo += valor;
    }

    getSaldo(): number {
        return this.saldo;
    }
}
const conta = new ContaBancaria(1000);
conta.depositar(500);
console.log(conta.getSaldo()); // Saída: 1500
