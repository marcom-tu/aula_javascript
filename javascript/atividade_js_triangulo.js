let A = 6;
let B = 8;
let C = 10;
let maior = Math.max(A,B,C);
let menor = Math.min(A,B,C);
let medio = (A+B+C-maior-menor);
console.log("A",A,"|","B",B,"|","C",C);
console.log("Maior",maior);
console.log("Medio",medio);
console.log("Menor",menor);
let texto = "";
maior*maior == ((medio*medio)+(menor*menor)) ? texto="Triangulo Retangulo" : medio = medio;
maior*maior > ((medio*medio)+(menor*menor)) ? texto=("Triangulo Obtusangulo") : medio = medio;
maior*maior < ((medio*medio)+(menor*menor)) ? texto=("Triangulo Acutangulo") : medio = medio;
maior==medio && menor==medio ?  console.log("Triangulo Equilatero") : medio = medio;
(maior==medio && menor!=medio) || (menor==medio && maior!=medio) ?  console.log("Triangulo Isosceles") : medio = medio;
maior >= (medio+menor) ? texto = "Não forma triangulo" : medio = medio;
console.log(texto)