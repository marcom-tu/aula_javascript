let coluna = [];
let linha = [];
let tiro = [];

let posicao1 = [Math.floor(Math.random() * 5),Math.floor(Math.random() * 5)];
let posicao2 = [Math.floor(Math.random() * 5),Math.floor(Math.random() * 5)];
let posicao3 = [Math.floor(Math.random() * 5),Math.floor(Math.random() * 5)];
console.log(posicao1);
console.log(posicao2);
console.log(posicao3);

for (let i = 0; i < 5; i++){
    for (let j = 0; j < 5; j++){
        if(i == posicao1[0] && j == posicao1[1] ||
            i == posicao2[0] && j == posicao2[1] ||
            i == posicao3[0] && j == posicao3[1]
        ){
            linha.push("N");
        }else{
            linha.push("~");
        }
    }
    coluna.push(linha);
    linha = [];
}

let rodando = true;

while(rodando){
    tiro = [Math.floor(Math.random() * 5), Math.floor(Math.random() * 5)];
    if(coluna[tiro[0]][tiro[1]] == "N"){
        console.log("Fogo! Acertou o navio");
        coluna[tiro[0]][tiro[1]] = "X";
    }else if(coluna[tiro[0]][tiro[1]] == "~"){
        console.log("Agua! Errou o navio");
        coluna[tiro[0]][tiro[1]] = "*";
    }
    console.log(coluna);
    if(posicao1[0] == tiro[0] && posicao1[1] == tiro[1]){
        posicao1 = "null";
    }
    if(posicao2[0] == tiro[0] && posicao2[1] == tiro[1]){
        posicao2 = "null";
    }
    if(posicao3[0] == tiro[0] && posicao3[1] == tiro[1]){
        posicao3 = "null";
    }
    if(posicao1 == "null" && posicao2 == "null" && posicao3 == "null"){
        console.log("Todos os navios foram afundados!");
        rodando = false;
    }
}

console.log(coluna);