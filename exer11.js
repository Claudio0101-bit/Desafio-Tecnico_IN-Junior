/*
    Exercício 11 do Desafio Técnico - Processo Seletivo da {IN} Junior
    Autor: Cláudio Pires Salgado

    Programa de Contagem de Números em Ordem Crescente.
*/
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let arr = [];

// Função para Contar quantos Números estão em Ordem Crescente em um Array
function countSorted(arr) {
    let count = 0;
    
    arr.forEach((value, ind) => {
        if (value > arr[ind - 1]) {
            count += 1;
        }
    });
    
    return count;
}

// Função para Obter Números do Usuário Recursivamente, armazená-los em um Array e chamar a Função 'countSorted'
function getNumbers(ind, qtd) {
    rl.question(`Digite o ${ind + 1}° número: `, function(number) {
        let n = Number(number.trim());

        // Validando a Entrada: se não for um número, pede o mesmo número novamente
        if (number.trim() === '' || !Number.isFinite(n)) {
            console.log('Entrada inválida. Por favor, digite um número.');
            getNumbers(ind, qtd);
            return;
        }

        arr.push(n);
        if (ind + 1 < qtd) {
            getNumbers(ind + 1, qtd);
        } else {
            let count = countSorted(arr);   
            
            // Impressão da quantidade de Números em Ordem Crescente
            console.log(count);      
            rl.close();
        }
    });
}


// Solicita ao Usuário quantos Números ele deseja inserir (em loop, validando a entrada)
// e chama a Função 'getNumbers' para obtê-los
function requestQuantity() {
    rl.question("Digite quantos números deseja inserir: ", function(qtd) {
        let q = Number(qtd.trim());

        if (qtd.trim() === '' || !Number.isInteger(q) || q <= 0) {
            console.log('Entrada inválida. Digite um número inteiro maior que zero.');
            requestQuantity();
            return;
        }

        getNumbers(0, q);
    });
}

// Iniciando o Programa
requestQuantity();
