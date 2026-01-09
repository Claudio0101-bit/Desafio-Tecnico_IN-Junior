/*
    Exercício 2 do Desafio Técnico - Processo Seletivo da IN Junior
    Autor: Cláudio Pires Salgado

    Programa de Cálculo de Fatorial com Validação de Entrada e Repetição.
*/
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Função para Calcular o Fatorial de um Número Inteiro Não Negativo 
function fatorial(n) {
  let result = 1;
  for (let i = 1; i <= n; i++) {
    result *= i;
  }
  return result;
}

// Função Principal que Solicita o Número ao Usuário(em loop, validando a entrada) e calcula seu Fatorial
function requestNumber() {
    console.log('\n------------- Programa de Cálculo de Fatorial ------------');
    rl.question('\nDigite um número inteiro não negativo para calcular o fatorial: ', function(number) {
        let n = Number(number);

        if (!Number.isInteger(n) || n < 0) {
            console.log('\nEntrada inválida. Por favor, tente novamente. São aceitos apenas números inteiros não negativos.');
            requestNumber();
            return;
        }

        let result = fatorial(n);
        console.log(`\nO fatorial de ${n} é: ${result}`);
        console.log('----------------------------------------------------------\n');
        shouldContinue();
    });
}

// Função para Perguntar se o Usuário deseja Continuar e Calcular outro Fatorial
function shouldContinue() {
    rl.question('\nDeseja calcular o fatorial de outro número? (S/N): ', function(answer) {
        if (answer.toLowerCase() === 's') {
            requestNumber();
        } else if (answer.toLowerCase() === 'n') {
            console.log('\nCálculos encerrados. Obrigado por usar este programa!');
            rl.close();
        } else {
            console.log('\nResposta inválida. Por favor, digite "s" para sim ou "n" para não.');
            shouldContinue();
        }
    });
}

// Iniciando o Programa Requisitando o Primeiro Número ao Usuário
requestNumber();
