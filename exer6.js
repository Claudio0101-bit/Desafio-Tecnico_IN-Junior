/*
    Exercício 6 do Desafio Técnico - Processo Seletivo da {IN} Junior
    Autor: Cláudio Pires Salgado

    Programa de Cálculo da Sequência de Fibonacci.
*/
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Objeto para armazenar os termos já calculados (memoização)
const memo = {};

// Função Recursiva com Memoização: cada termo é calculado uma única vez,
// evitando o crescimento exponencial de chamadas da recursão simples.
// Usa BigInt (0n, 1n) para manter a precisão em termos muito grandes:
// a partir do 79º termo, os valores passam de Number.MAX_SAFE_INTEGER
function fibonacci(n) {
    if (n === 0) {
        return 0n;
    } else if (n === 1) {
        return 1n;
    }
    if (memo[n] === undefined) {
        memo[n] = fibonacci(n - 1) + fibonacci(n - 2);
    }
    return memo[n];
}

// Função Principal que Solicita ao Usuário um Número Inteiro Não Negativo (em loop, validando a entrada)
// e exibe a Sequência de Fibonacci até essa quantidade de termos
function requestNumber() {
    rl.question('Digite um número inteiro não negativo para calcular a sequência de Fibonacci até essa quantidade: ', function(number) {
        let n = Number(number.trim());

        if (number.trim() === '' || !Number.isInteger(n) || n < 0) {
            console.log('\nEntrada inválida. São aceitos apenas números inteiros não negativos.\n');
            requestNumber();
            return;
        }

        for (let i = 0; i < n; i++) {
            console.log(fibonacci(i).toString()); // toString() evita exibir o sufixo "n" do BigInt
        }
        rl.close();
    });
}

console.log('\n------------- Programa de Exibição da Sequência de Fibonacci ------------');
requestNumber();

