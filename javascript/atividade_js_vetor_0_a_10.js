let vetor = [];

for (let j = 0; j < 1000; j++) {
    vetor[j] = Math.floor(Math.random() * 10);
}

console.log(vetor);

for (let i = 0; i < vetor.length; i = i+2) {
    vetor[i] % 2 == 1 ? console.log("Índice: " + i + " - Valor: " + vetor[i]) : null;
}
