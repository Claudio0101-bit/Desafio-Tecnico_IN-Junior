/*
    Exercício 4 do Desafio Técnico - Processo Seletivo da IN Junior
    Autor: Cláudio Pires Salgado

    Programa de Conversão de Valor Monetário. (Reais para Dólares e Euros)

    Taxas de Câmbio Utilizadas:
    ● Taxa de câmbio para euro: €1 = R$6,10
    ● Taxa de câmbio para dólar: US$1 = R$5,70
*/
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log('\n------------- Programa de Conversão de Moeda ------------');
console.log('Modelo de entrada: 123.45 (valor em Reais)');
rl.question('\n\nDigite o valor em Reais (R$) que deseja converter: ', function(answer) {

    let valorReais = parseFloat(answer);
    let cotacaoDolar = 5.70; // Cotação do Dólar usada
    let cotacaoEuro = 6.10;  // Cotação do Euro usada       
    console.log(`\nValor em Reais: R$ ${valorReais.toFixed(2)}`);
    console.log(`Valor em Dólares: US$ ${(valorReais / cotacaoDolar).toFixed(2)}`);
    console.log(`Valor em Euros: € ${(valorReais / cotacaoEuro).toFixed(2)}\n`);
    rl.close();
});