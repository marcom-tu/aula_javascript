let chico = 1.50;
let ze = 1.40;
let ano = 0;
do{
    ano++
    chico = chico + 0.02;
    ze = ze + 0.03;
    console.log("Ano: ", ano, "Chico: ", chico.toFixed(2), "Ze: ", ze.toFixed(2));
}while(ze <= chico);