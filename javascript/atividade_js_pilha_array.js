let pilha = [];
let item = 1;

const print = (pilha) => console.log(pilha);
const entrarult = (pilha,item) => pilha.push(item);
const sairult = (pilha) => pilha.pop();
const entrarpri = (pilha,item) => pilha.unshift(item);
const sairpri = (pilha) => pilha.shift();

print(pilha);
for (let i = 0; i < 3; i++){
    entrarult(pilha,item);
    print(pilha);
    item++;
}
item = 1;
for (let i = 0; i < 3; i++){
    sairult(pilha);
    print(pilha);
    item++;
}
item = 1;
for (let i = 0; i < 3; i++){
    entrarpri(pilha,item);
    print(pilha);
    item++;
}
item = 1;
for (let i = 0; i < 3; i++){
    sairpri(pilha);
    print(pilha);
    item++;
}
item = 1;