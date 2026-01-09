/*
    Exercício 10 do Desafio Técnico - Processo Seletivo da IN Junior
    Autor: Cláudio Pires Salgado

    Programa de uma Central de Atendimento.
*/
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

// Fila de Clientes
let clients = [];

// Função para Exibição do Menu de Opções e Fila de Clientes
function showMenu() {
  console.log('\n------------- Programa de Central de Atendimento -------------');

  if (clients.length === 0) {
    console.log('\nNenhum cliente aguardando atendimento.');
  } else {
    console.log('\nClientes na Fila de Espera: \n');
    clients.forEach((cliente, index) => {
      console.log(`${index + 1}° = ${cliente}`);
    });
  }
  console.log('\nOpções:');
  console.log('1 -> Novo Cliente');
  console.log('2 -> Atender Cliente');
  console.log('3 -> Sair');
}

// Função Principal de Execução das Opções do Menu (Com loop)
function main() {
    
    showMenu();

    rl.question('\nEscolha uma opção: ', (opcao) => {
        switch (opcao) {

            // Adicionar Novo Cliente no Final da Fila, requisitando seu Nome
            case '1':
                rl.question('\nDigite o nome do Novo Cliente: ', (nome) => {
                    clients.push(nome);
                    console.log(`${nome} foi adicionado à Fila de Clientes.`);
                    main(); // Chama a função main novamente para exibir o menu
                });
                break;

            // Atender o Primeiro Cliente da Fila, removendo do Início da Fila e exibindo seu Nome
            case '2':
                if (clients.length === 0) {
                    console.log('\nNão há clientes na Fila de Clientes.');
                } else {
                    let atendido = clients.shift();
                    console.log(`\nAtendendo cliente: ${atendido}`);
                    console.log(`Cliente ${atendido} atendido e removido da Fila de Clientes.`);
                }
                main(); // Chama a função main novamente para exibir o menu
                break;

            // Sair do Programa
            case '3':
                console.log('\nEncerrando o Programa de Atendimento...');
                rl.close();
                break;

            default:
                console.log('\nOpção inválida. Tente novamente.');
                main(); // Chama a função main novamente para exibir o menu
                break;
        }     
  });
}

// Inicia o programa
main();
