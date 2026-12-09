/*
    Exercício 1 do Desafio Técnico - Processo Seletivo da {IN} Junior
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

// Função para Resolver a Equação quando a = 0 (Equação de 1º Grau: bx + c = 0)
function resolverPrimeiroGrau(b, c) {
    console.log('\nComo a = 0, a equação não é de 2º grau, e sim de 1º grau (bx + c = 0).');

    if (b !== 0) {
        console.log(`A equação possui uma única raiz real: x = ${-c / b}`);
    } else if (c === 0) {
        console.log('A equação possui infinitas soluções (0 = 0).');
    } else {
        console.log('A equação não possui solução.');
    }
}

// Função Principal que Obtém os Coeficientes do Usuário (em loop, validando a entrada) e Resolve a Equação
function requestCoefficients() {
    rl.question('\nDigite os coeficientes "a", "b" e "c" separados por vírgula (a,b,c): ', (coeficientes) => {

        // Separando a Entrada e Convertendo os Coeficientes para Números
        let partes = coeficientes.split(",");
        let [a, b, c] = partes.map(Number);

        // Validando a Entrada: devem ser exatamente 3 números válidos
        if (partes.length !== 3 || partes.some(p => p.trim() === '') || ![a, b, c].every(Number.isFinite)) {
            console.log('\nEntrada inválida. Digite exatamente 3 números separados por vírgula, como no exemplo: 1,-3,2');
            requestCoefficients();
            return;
        }

        // Caso a = 0: a Fórmula de Bhaskara não se aplica (divisão por zero)
        if (a === 0) {
            resolverPrimeiroGrau(b, c);
            rl.close();
            return;
        }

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
}

// Iniciando o Programa
requestCoefficients();
