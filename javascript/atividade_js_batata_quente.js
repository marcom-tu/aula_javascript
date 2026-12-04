let criancas = ["Ana", "Bia", "Carlos", "Davi", "Eduardo"];
let aleatorio = Math.floor(Math.random() * 10) + 1;
let j = criancas.length-1;

for(let i = 0; i < j; i++){
aleatorio = Math.floor(Math.random() * 10) + 1;
console.log(aleatorio);

for(let i = 0; i < aleatorio; i++){
    criancas.push(criancas[0]);
    criancas.shift();
    console.log(criancas);
}
console.log("Criança eliminada: " + criancas[0]);
criancas.shift()
}
console.log("Criança Vencedora: " + criancas[0]);