/*
    Exercício 6 do Desafio Técnico - Processo Seletivo da IN Junior
    Autor: Cláudio Pires Salgado

    Programa de Cálculo da Sequência de Fibonacci.
*/
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function fibonacci(n) {
    if (n === 0) {
        return 0;
    } else if (n === 1) {
        return 1;
    }
    else {
        return fibonacci(n - 1) + fibonacci(n - 2);
    }
}

// Solicita ao usuário um número inteiro não negativo para exibir a sequência de Fibonacci até a quantidade do número
console.log('\n------------- Programa de Exibição da Sequência de Fibonacci ------------');
rl.question('Digite um número inteiro não negativo para calcular a sequência de Fibonacci até essa quantidade: ', function(number) {
    let n = parseInt(number);

    for (let i = 0; i < n; i++) {
        console.log(fibonacci(i));
    }
    rl.close();
});

