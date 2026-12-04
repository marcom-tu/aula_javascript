// Comentario em linha
/*
Comentario com varias linhas
*/
    console.log("Olá Mundo");

// MATEMATICA
    Math.pow(2,53)  // Potencia
    Math.round(.6)  // Arredonda Inteiro
    Math.floor(.6)  // Arredonda para Baixo
    Math.abs(-5)    // Ansoluto
    Math.max(x,y,z)// Maior
    Math.min(x,y,z) // Menor
    Math.random()   // Aleatório
    Math.pi         // PI (3,14...)
    Math.sqrt(3)    // Raiz Quadrada
    Math.sin(0)     // Seno

// VARIAVEIS
    const pi = 3.14;// Constante
    let bool = true;// Mutavel
    var nulo = null;// Antigo (Evitar usar o VAR)

// OPERADORES MATEMATICOS
    10 + 5 == 15     // Adição
    10 - 5 == 5      // Subtração
    10 * 5 == 50     // Multiplicação
    10 / 4 == 2.5    // Divisão
    2 ** 3 == 8      // Exponenciação (Potencia)
    10 % 3 == 1      // Modulo

// OPERADORES COMPARATIVOS
    "1" == 1    // TRUE
    0 != false  // FALSE
    5 === "5"   // FALSE
    5 !== "5"   // TRUE
    10 > 5      // TRUE
    10 < 5      // FALSE
    10 >= 10    // TRUE
    8 <= 5      // FALSE

// OPERADORES LOGICOS
    &&  // E
    ||  // OU
    !   // NEGAÇÃO

// IF
const idade = 15;
let permissao = idade == 10;
if(permissao){
    console.log("Acesso permitido!");
}else{
    console.log("Acesso negado! Menor de idade.");
}

// SWITCH CASE
const plano = "pro";
switch (plano){
    case "basico":
        console.log("Acesso a filmes em SD.");
    break;
    case "pro":
        console.log("Acesso a filmes em Full HD.");
    break;
    default:
        console.log("Plano inválido.");
    break;
}

// OPERADOR TERNARIO
const saldo = 100;
const statusConta = saldo >= 0 ? "Positivo" : "Negativo";
console.log(statusConta);

// FOR
for(let i = 1; i <= 5; i++){
    console.log("Loop")
}

// WHILE
let energia = 3;
while(energia > 0){
    console.log("Atacando! Energia Restante: "+energia);
    energia-- ;
}
console.log("Sem energia para atacar.");

// DO WHILE
let numero = 10;
do{
    console.log("Número: " + numero);
    numero++;
}while(numero < 5);

// FUNÇÃO
    // SEM RETURN;
function saudar(nome){
    console.log("Olá, "+nome+"! Seja bem-vindo.");
}
saudar("Ana");
saudar("Lucas");
    // COM RETURN
function calcularDesconto(valor,desconto = 10){
    return valor - (valor * desconto / 100);
}
console.log(calcularDesconto(100));
console.log(calcularDesconto(100 , 25));
// EXPRESSÃO DE FUNÇÃO
const multiplicar = function(a,b){
    return a * b;
}
console.log(multiplicar(5,10));
// ARROW FUNCTION
    // ARROW FUNCTION COM MAIS DE UMA LINHA
    const somar = (a,b) => {
        const resultado = a + b;
        return resultado;
    }
    console.log(somar(5,10));
    // ARROW FUNCTION COM UMA LINHA
    const dividir = (a,b) => a / b;
    console.log(dividir(10,2));

// ARRAYS
const frutas = ["maçã","banana", "uva", "manga"];
console.log(frutas[0]);     // Maçã
console.log(frutas[2]);     // Uva
console.log(frutas.length); // 4
console.log(frutas.sort()); // Ordena
console.log(frutas.sort(a,b) => b - a); // Ordena em ordem decrescente
console.log(frutas.includes("banana")); // TRUE
console.log(frutas.indexOf("manga")); // 3
console.log(frutas.indexOf("abacaxi")); // -1 (Não encontrado)
frutas[1] = "morango";      // Substitui banana por morango
    // Itens de ARRAYs
    frutas.push("Pera")     // Adiciona item no final
    frutas.pop()            // Remove ultimo item
    frutas.unshift("Kiwi")  // Adiciona item no inicio
    frutas.shift()          // Remove o primeiro item
    //

// ARRAYS Matrizes
const matriz = [
    [1,2,3],
    [4,5]
]
matriz[1][1]="3";
console.log(matriz[1][1]);