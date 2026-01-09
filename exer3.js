/*
    Exercício 3 do Desafio Técnico - Processo Seletivo da IN Junior
    Autor: Cláudio Pires Salgado

    Programa com uma Função de Verificação de Idades.
*/
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Função para Verificar se as Pessoas dos Anos de Nascimento recebidos são Maiores ou Menores de Idade
// Recebe Array com os Anos de Nascimento e o Ano Atual, inserido pelo Usuário
function verificarIdades(anosNascimento, anoAtual) {
    
    let people = [];
    console.log('\nResultado da Verificação de Idades:\n\n');
    for (let i = 0; i < anosNascimento.length; i++) {
        let idade = anoAtual - anosNascimento[i];
        if (idade >= 18) {
            console.log(`Pessoa ${i + 1}: Maior de idade`);
            people.push("maior");
        } else if (idade >= 0 && idade < 18) {
            console.log(`Pessoa ${i + 1}: Menor de idade`);
            people.push("menor");
        } else {
            console.log(`Pessoa ${i + 1}: Ano de nascimento inválido`);
            people.push("inválido");
        }
    }
    return people;
}

// Função para Solicitar o Ano Atual ao Usuário, Verificar as Idades e Exibir o Array de Resultados
function requestCurrentYear(anosNascimento) {
    rl.question("\nDigite o ano atual: ", function(currentYear) {
        var anoAtual = Number(currentYear);
        let result = verificarIdades(anosNascimento, anoAtual);
        console.log('\n\nArray de resultados (maior/menor):');
        console.log(result);
        rl.close();
    });
}

// Função Principal para Obter o Array de Anos de Nascimento(ou usar Array de Exemplo) e o Ano Atual do Usuário
function getAgesArrayAndVerify(exampleYears) {
    
    console.log('\n------------- Programa de Verificação de Idades ------------');
    rl.question(`\nDigite "E" para verificar os seguintes anos de nascimento(exemplo): ${exampleYears}, ou qualquer outro valor para digitar manualmente: `, function(input) {
        
        let anosNascimento = [];

        if (input.toLowerCase() === 'e') {
            anosNascimento = exampleYears;
            requestCurrentYear(anosNascimento);
        } else {
            rl.question("\nDigite os anos de nascimento separados por vírgula: ", function(years) {
                anosNascimento = years.split(",").map(Number);
                requestCurrentYear(anosNascimento);
            });
        }
    });
}



// Exemplo de Anos de Nascimento para Teste
let exampleYears = [2005, 1990, 2010, 1985, 2023];

// Iniciando o Programa
getAgesArrayAndVerify(exampleYears);
