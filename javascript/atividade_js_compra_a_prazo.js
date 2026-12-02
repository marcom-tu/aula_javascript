function calculadora(total,qtd_parcelas){
    parcela = total / qtd_parcelas;
    console.log("Valor da Parcela a prazo: R$",parcela.toFixed(2))
}

let total = 3530.8;
let qtd_parcelas = 14;
console.log("COMPRA A PRAZO");
console.log("Valor da compra: R$", total.toFixed(2));
console.log("Numero de parcelas:",qtd_parcelas.toFixed());
calculadora(total,qtd_parcelas);
