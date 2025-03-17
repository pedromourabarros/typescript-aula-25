// 1. Variáveis
var nome = "Maria";
var idade = 30;
var ativo = true;
// 2. Array
var notas = [8, 9, 10];
notas.push(7); // Adiciona um novo elemento (7) ao array
console.log(notas[0]); // Saída: 8 (acesso pelo índice)
// 3. Tupla
var aluno = ["João", 25];
console.log(aluno[0]); // Saída: "João"
console.log(aluno[1]); // Saída: 25
// aluno[1] = "Maria"; // Erro: Tipo 'string' não é atribuível a 'number'
// 4. Enum
var Status;
(function (Status) {
    Status[Status["Pendente"] = 0] = "Pendente";
    Status[Status["EmAndamento"] = 1] = "EmAndamento";
    Status[Status["Concluido"] = 2] = "Concluido";
})(Status || (Status = {}));
var tarefa = Status.EmAndamento;
console.log(tarefa); // Saída: 1 (valor associado a EmAndamento)
// 5. Função de Soma
function soma(a, b) {
    return a + b;
}
console.log(soma(5, 3)); // Saída: 8
// 6. Função com Parâmetro Opcional
function saudacao(nome, idade) {
    return idade ? "Ol\u00E1, ".concat(nome, ", voc\u00EA tem ").concat(idade, " anos!") : "Ol\u00E1, ".concat(nome, "!");
}
console.log(saudacao("Maria")); // Saída: "Olá, Maria!"
console.log(saudacao("João", 25)); // Saída: "Olá, João, você tem 25 anos!"
// 7. Classe Pessoa
var Pessoa = /** @class */ (function () {
    function Pessoa(nome, idade) {
        this.nome = nome;
        this.idade = idade;
    }
    Pessoa.prototype.apresentar = function () {
        return "Meu nome \u00E9 ".concat(this.nome, " e tenho ").concat(this.idade, " anos.");
    };
    return Pessoa;
}());
var pessoa1 = new Pessoa("Carlos", 40);
console.log(pessoa1.apresentar()); // Saída: "Meu nome é Carlos e tenho 40 anos."
// 8. Modificando Acesso: Classe Conta Bancária
var ContaBancaria = /** @class */ (function () {
    function ContaBancaria(saldoInicial) {
        this.saldo = saldoInicial;
    }
    ContaBancaria.prototype.depositar = function (valor) {
        this.saldo += valor;
    };
    ContaBancaria.prototype.getSaldo = function () {
        return this.saldo;
    };
    return ContaBancaria;
}());
var conta = new ContaBancaria(1000);
conta.depositar(500);
console.log(conta.getSaldo()); // Saída: 1500
