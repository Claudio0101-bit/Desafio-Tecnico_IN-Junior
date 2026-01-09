/*
    Exercício 10 do Desafio Técnico - Processo Seletivo da IN Junior
    Autor: Cláudio Pires Salgado

    Programa de Gerenciamento de Time de Futebol.
*/

const readline = require('readline');
    
const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
});



// Array vazio para armazenar os jogadores do time --- Funcionalidade 1 
let time = [];

// Função para Adicionar Jogador ao Time --- Funcionalidade 2
function adicionarJogador(nome, idade, posicao, pontuacao) {
    time.push({ nome, idade, posicao, pontuacao });
    console.log(`\nJogador ${nome} adicionado ao time.`);
}



// Função para Buscar Jogadores por Posição --- Funcionalidade 3
function buscarPosicao(posicao) {
    let playersInPosition = time.filter(player => player.posicao.toLowerCase() === posicao.toLowerCase());
    
    if (playersInPosition.length === 0) {
        console.log('\nNenhum jogador encontrado na posição especificada.');
    } else {
        console.log(`\nJogador(es) na posição ${posicao}:`);
        playersInPosition.forEach(player => 
            {console.log(`-> ${player.nome}, ${player.idade} anos, Pontuação: ${player.pontuacao}`);});
    }
        
}

// Função para Exibir o Time Completo --- Funcionalidade 4
function listarTime() {
    if (time.length === 0) {
        console.log('\nNenhum jogador no time.');
    }
    else {
        console.log('\nTime Completo:');
        time.forEach(player => {
        console.log(`-> ${player.nome}, ${player.idade} anos, Posição: ${player.posicao}, Pontuação: ${player.pontuacao}`);
        });
    }
}

// Função para Calcular e Exibir/Retornar a Pontuação Média do Time --- Funcionalidade 5
function calcularPontuacaoMedia() {
    if (time.length === 0) {
        console.log('\nNenhum jogador no time para calcular a pontuação média.');
        return;
    }
    else {
        let totalPontuation = time.reduce((sum, player) => sum + player.pontuacao, 0);
        let averagePontuation = totalPontuation / time.length;
        console.log(`\nPontuação média do time: ${averagePontuation.toFixed(2)}`);
        return averagePontuation;
    }
}

// Função para Exibir o Menu de Opções --- Funcionalidade 6
function showMenu() {
    console.log('\n\n--- Programa de Gerenciamento de Time de Futebol ---');
    console.log('\nOpções:');
    console.log('1 -> Adicionar Jogador');
    console.log('2 -> Buscar Jogadores por Posição');
    console.log('3 -> Listar Time Completo');
    console.log('4 -> Calcular Pontuação Média do Time');
    console.log('5 -> Sair');
}

// Função Principal de Execução das Opções do Menu (Com loop)
function main() {
    showMenu();
    
    rl.question('\nEscolha uma opção: ', (opcao) => {
        switch (opcao) {
            case '1':
                // Requisitar Dados do Jogador para o Usuário
                rl.question('Digite o nome do jogador: ', (nome) => {
                    rl.question('Digite a idade do jogador: ', (idade) => {
                        rl.question('Digite a posição do jogador: ', (posicao) => {
                            rl.question('Digite a pontuação do jogador: ', (pontuacao) => {
                                adicionarJogador(nome, parseInt(idade), posicao, Number(pontuacao));
                                main(); // Chama a função main novamente para exibir o menu
                            });
                        });
                    });
                });
                break;

            case '2':
                rl.question('Digite a posição para buscar jogadores: ', (posicao) => {
                    buscarPosicao(posicao);
                    main(); // Chama a função main novamente para exibir o menu
                });
                break;
            
            case '3':
                listarTime();
                main(); // Chama a função main novamente para exibir o menu
                break;
            
            case '4':
                calcularPontuacaoMedia();
                main(); // Chama a função main novamente para exibir o menu
                break;
            
            case '5':
                console.log('Saindo do Programa de Gerenciamento do Time de Futebol...');
                rl.close();
                break;
            
            default:
                console.log('Opção inválida. Tente novamente.');
                main(); // Chama a função main novamente para exibir o menu
                break;
        }
    });
}

// Iniciar o programa
main();