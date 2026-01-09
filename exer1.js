/*
    Exercício 1 do Desafio Técnico - Processo Seletivo da IN Junior
    Autor: Cláudio Pires Salgado

    Programa de Resolução de uma Equação de 2º Grau (ax² + bx + c = 0).
    Utilizando a Fórmula de Bhaskara.
*/
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log('\n------------- Programa de Resolução de Equação de 2º Grau ------------');

// Obtendo os coeficientes a, b e c da equação pelo usuário
rl.question('\nDigite os coeficientes "a", "b" e "c" separados por vírgula (a,b,c): ', (coeficientes) => {

    // Convertendo os Coeficientes para Números e atribuindo às Variáveis
    let [a, b, c] = coeficientes.split(",").map(Number);

    // Calculando o Discriminante (Delta)
    let delta = b**2 - 4*a*c;

    // Verificando o valor de delta para determinar as raízes
    if (delta < 0) {

        console.log('\nA equação não possui raízes reais.');

    } else if (delta === 0) {
        
        // Cálculo da única raiz real
        let raiz = -b / (2*a);
        console.log(`\nA equação possui uma única raiz real: x = ${raiz}`);

    } else {
        
        // Cálculo das duas raízes reais distintas
        let raiz1 = (-b + Math.sqrt(delta)) / (2*a);
        let raiz2 = (-b - Math.sqrt(delta)) / (2*a);
        console.log(`\nAs raízes da equação são: x1 = ${raiz1} e x2 = ${raiz2}`);

    }
    rl.close();
});
