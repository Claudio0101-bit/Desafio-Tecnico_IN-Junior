/*
    Exercício 5 do Desafio Técnico - Processo Seletivo da {IN} Junior
    Autor: Cláudio Pires Salgado

    Programa de Impressão de 'fizzbuzz'.
*/
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Função Principal que Solicita o Número ao Usuário (em loop, validando a entrada) e imprime o Resultado
function requestNumber() {
    rl.question('Digite um número inteiro: ', function(input) {

        let n = Number(input.trim());

        if (input.trim() === '' || !Number.isInteger(n)) {
            console.log('\nEntrada inválida. Por favor, digite um número inteiro.\n');
            requestNumber();
            return;
        }

        // Verifica se o número é múltiplo de 3 e/ou 5 e constrói a String "fizzbuzz" de saída
        let s = n % 3 === 0 ? "fizz" : "";
        s += n % 5 === 0 ? "buzz" : "";

        // Impressão da String resultante
        console.log(s);
        rl.close();
    });
}

console.log('\n------------- Programa de Impressão de "fizzbuzz" ------------');
requestNumber();
