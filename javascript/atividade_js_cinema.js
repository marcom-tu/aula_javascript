let fileira = [];
let coluna = [];
let aleatorio = Math.floor(Math.random() * 10) + 1;

for (let i = 0; i < 10; i++){
   for (let j = 0; j < 10; j++){
    aleatorio = Math.floor(Math.random() * 10) + 1;
    if(aleatorio%2==0){
        coluna.push("X");
    }else{
        coluna.push("O");
    }
   } 
   fileira.push(coluna);
   coluna = [];
}
console.log(fileira);
