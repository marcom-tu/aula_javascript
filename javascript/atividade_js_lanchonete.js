let codproduto = Math.floor(Math.random() * 5) + 1;
let qtdproduto = Math.floor(Math.random() * 10) + 1;
let valor = 0;
let nomeproduto = "";
switch (codproduto){
    case 1:
        valor = 4.00;
        nomeproduto = "Cachorro Quente";
    break;
    case 2:
        valor = 4.50;
        nomeproduto = "X-Salada";
    break;
    case 3:
        valor = 5.00;
        nomeproduto = "X-Bacon";
    break;
    case 4:
        valor = 2.00;
        nomeproduto = "Torrada Simples";
    break;
    case 5:
        valor = 1.50;
        nomeproduto = "Refrigerante";
    break;
}

const custo = (a,b) => a * b;

console.log("Código do produto: " + codproduto);
console.log("Produto: " + nomeproduto);
console.log("Quantidade: " + qtdproduto);
console.log("Total: R$ " + custo(valor,qtdproduto).toFixed(2));