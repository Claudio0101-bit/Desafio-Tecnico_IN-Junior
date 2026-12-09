/*
    Exercício 4 do Desafio Técnico - Processo Seletivo da {IN} Junior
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

const cotacaoDolar = 5.70; // Cotação do Dólar usada
const cotacaoEuro = 6.10;  // Cotação do Euro usada

// Função Principal que Solicita o Valor ao Usuário (em loop, validando a entrada) e faz a Conversão
function requestValue() {
    rl.question('\n\nDigite o valor em Reais (R$) que deseja converter: ', function(answer) {

        // Aceita tanto ponto quanto vírgula como separador decimal (123.45 ou 123,45)
        let entrada = answer.trim().replace(',', '.');
        let valorReais = Number(entrada);

        if (entrada === '' || !Number.isFinite(valorReais) || valorReais < 0) {
            console.log('\nEntrada inválida. Digite um valor numérico não negativo, como no modelo: 123.45');
            requestValue();
            return;
        }

        console.log(`\nValor em Reais: R$ ${valorReais.toFixed(2)}`);
        console.log(`Valor em Dólares: US$ ${(valorReais / cotacaoDolar).toFixed(2)}`);
        console.log(`Valor em Euros: € ${(valorReais / cotacaoEuro).toFixed(2)}\n`);
        rl.close();
    });
}

console.log('\n------------- Programa de Conversão de Moeda ------------');
console.log('Modelo de entrada: 123.45 (valor em Reais)');
requestValue();