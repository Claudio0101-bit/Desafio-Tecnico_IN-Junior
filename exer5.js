/*
    Exercício 5 do Desafio Técnico - Processo Seletivo da IN Junior
    Autor: Cláudio Pires Salgado

    Programa de Impressão de 'fizzbuzz'.
*/
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log('\n------------- Programa de Impressão de "fizzbuzz" ------------');
rl.question('Digite um número inteiro: ', function(input) {
    
    let n = parseInt(input);
    let s = "";
    
    // Verifica se o número é múltiplo de 3 e/ou 5 e constrói a String "fizzbuzz" de saída
    s = n % 3 === 0 ? "fizz" : "";
    s += n % 5 === 0 ? "buzz" : "";
    
    // Impressão da String resultante
    console.log(s);
    rl.close();
});
