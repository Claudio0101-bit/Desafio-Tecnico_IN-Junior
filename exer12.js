/*
    Exercício 12 do Desafio Técnico - Processo Seletivo da IN Junior
    Autor: Cláudio Pires Salgado

    Programa de Busca por Elemento Único.
*/
function encontrarElementoUnico(arr) {
    
    // Variável para armazenar o Elemento Único encontrado
    let uniqueElement;
    
    // Percorre o Array para encontrar o Elemento que não possui duplicata
    arr.forEach((value, index) => {
        if (arr.indexOf(value) === arr.lastIndexOf(value)) {
            uniqueElement = value;
        }
    });
    
    // Impressão do Elemento Único encontrado
    console.log(uniqueElement);
    // Retorna o Elemento Único encontrado
    return uniqueElement;
}

// Matriz com Arrays de Inteiros para Teste da Função 'encontrarElementoUnico'
examples = [
    [1, 2, 3, 2, 1],
    [4, 5, 6, 5, 4, 6, 7],
    [10, 20, 10, 30, 20, 40, 30],
    [300, 200, 100, 200, 100],
    [2, 2, 4, 5, 4]
]

/* 
    Saída esperada da Matriz de Testes:
    3
    7
    40
    300
    5
*/

// Chamada da Função 'encontrarElementoUnico' para cada Array de Teste na Matriz 'examples'
examples.forEach((arr) => {
    encontrarElementoUnico(arr);
});