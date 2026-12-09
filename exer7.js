/*
    Exercício 7 do Desafio Técnico - Processo Seletivo da {IN} Junior
    Autor: Cláudio Pires Salgado

    Programa de Detecção de Palíndromos
*/
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log('\n------------- Programa de Detecção de Palíndromos ------------');
rl.question('Digite uma palavra ou frase para verificar se é um palíndromo: ', function(string) {

    // Convertendo para minúsculas, removendo os acentos (mantendo a letra base: "ó" -> "o")
    // e, por fim, removendo espaços e pontuações
    let s = string
        .toLowerCase()
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .replace(/[^a-z0-9]/g, '');

    // Invertendo a string para comparação
    let reversedS = s.split('').reverse().join('');

    // Verificando se é palíndromo
    if (s === reversedS) {
        console.log(`A entrada dada é um palíndromo.`);
    } else {
        console.log(`A entrada dada não é um palíndromo.`);
    }
    rl.close();
});
