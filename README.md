# 💻 Desafio Técnico — [{IN} Junior](https://injunior.com.br/) (Processo Seletivo 26.1)

Este repositório reúne as minhas soluções para o **Desafio Técnico da [{IN} Junior](https://injunior.com.br/)**, a Empresa Júnior do Instituto de Computação da Universidade Federal Fluminense (UFF). O desafio é uma das etapas do **Processo Seletivo** da empresa, e eu fui **aprovado no Processo Seletivo 26.1** 🎉.

São **13 exercícios em JavaScript**, executados no terminal com **Node.js**. Eles cobrem lógica de programação, estruturas de controle, funções, recursão, manipulação de arrays e objetos, e entrada de dados interativa pelo módulo nativo `readline`.

---

## 📋 Sumário

- [Sobre o Desafio](#-sobre-o-desafio)
- [Tecnologias](#-tecnologias)
- [Como executar](#-como-executar)
- [Exemplo de execução](#-exemplo-de-execução)
- [Exercícios](#-exercícios)
- [Conceitos praticados](#-conceitos-praticados)
- [Autor e Contato](#-autor-e-contato)
- [Licença](#-licença)

---

## 🎯 Sobre o Desafio

A [{IN} Junior](https://injunior.com.br/) é uma empresa júnior de computação, formada por estudantes dos cursos do Instituto de Computação da UFF, que desenvolvem projetos reais de tecnologia. No Processo Seletivo, o Desafio Técnico avalia o raciocínio lógico, a organização do código e a familiaridade do candidato com os fundamentos de programação.

Neste desafio, cada questão virou um programa independente (`exerN.js`). Sempre que fazia sentido, os programas recebem dados do usuário pelo terminal, validam a entrada e mostram o resultado de forma clara.

---

## 🛠 Tecnologias

- **JavaScript (ES6+)**: arrow functions, template literals, desestruturação, `map`, `filter`, `reduce` e `forEach`
- **Node.js**: ambiente de execução
- **`readline`**: módulo nativo do Node.js para ler dados do terminal

> Não há dependências externas, então não é preciso rodar `npm install`.

---

## ▶ Como executar

1. Instale o [Node.js](https://nodejs.org/) (qualquer versão LTS recente).
2. Clone o repositório:
   ```bash
   git clone https://github.com/Claudio0101-bit/Desafio-Tecnico_IN-Junior.git
   cd Desafio-Tecnico_IN-Junior
   ```
3. Execute o exercício que quiser, usando os scripts do `package.json` (de `exer1` a `exer13`):
   ```bash
   npm run exer1
   ```
   Ou diretamente com o Node.js:
   ```bash
   node exer1.js
   ```

---

## 🖥 Exemplo de execução

Trecho de uma execução do `exer13.js` (Gerenciamento de Time de Futebol), com as entradas digitadas pelo usuário:

```text
$ npm run exer13

--- Programa de Gerenciamento de Time de Futebol ---

Opções:
1 -> Adicionar Jogador
2 -> Buscar Jogadores por Posição
3 -> Listar Time Completo
4 -> Calcular Pontuação Média do Time
5 -> Sair

Escolha uma opção: 1
Digite o nome do jogador: João
Digite a idade do jogador: 21
Digite a posição do jogador: Atacante
Digite a pontuação do jogador: 9.5

Jogador João adicionado ao time.

(...)

Escolha uma opção: 3

Time Completo:
-> João, 21 anos, Posição: Atacante, Pontuação: 9.5
-> Pedro, 23 anos, Posição: Goleiro, Pontuação: 8

(...)

Escolha uma opção: 4

Pontuação média do time: 8.75
```

> Todos os programas interativos validam a entrada: se o usuário digitar algo inválido (um texto no lugar de um número, por exemplo), o programa avisa e pede o dado novamente.

---

## 📚 Exercícios

| Nº | Arquivo | Programa | Interativo |
|----|---------|----------|:----------:|
| 1  | [`exer1.js`](exer1.js)   | Resolução de equação de 2º grau (Bhaskara) | ✅ |
| 2  | [`exer2.js`](exer2.js)   | Cálculo de fatorial com validação e repetição | ✅ |
| 3  | [`exer3.js`](exer3.js)   | Verificação de idades (maior/menor de idade) | ✅ |
| 4  | [`exer4.js`](exer4.js)   | Conversão de Reais para Dólares e Euros | ✅ |
| 5  | [`exer5.js`](exer5.js)   | FizzBuzz | ✅ |
| 6  | [`exer6.js`](exer6.js)   | Sequência de Fibonacci | ✅ |
| 7  | [`exer7.js`](exer7.js)   | Detecção de palíndromos | ✅ |
| 8  | [`exer8.js`](exer8.js)   | Contagem de livros por categoria | ❌ |
| 9  | [`exer9.js`](exer9.js)   | Lista de autores únicos | ❌ |
| 10 | [`exer10.js`](exer10.js) | Central de atendimento (fila de clientes) | ✅ |
| 11 | [`exer11.js`](exer11.js) | Contagem de números em ordem crescente | ✅ |
| 12 | [`exer12.js`](exer12.js) | Busca pelo elemento único de um array | ❌ |
| 13 | [`exer13.js`](exer13.js) | Gerenciamento de time de futebol | ✅ |

### 1️⃣ Equação de 2º Grau — `exer1.js`
Lê os coeficientes `a`, `b` e `c` (no formato `a,b,c`), calcula o discriminante **Δ = b² − 4ac** e informa se a equação:
- não tem raízes reais (Δ < 0);
- tem uma única raiz real (Δ = 0);
- tem duas raízes reais distintas (Δ > 0), calculadas pela fórmula de Bhaskara.

Se `a = 0`, a fórmula de Bhaskara não se aplica (haveria divisão por zero). Nesse caso, o programa resolve a equação como de 1º grau (`bx + c = 0`) e informa se ela tem uma raiz, infinitas soluções ou nenhuma solução.

### 2️⃣ Fatorial — `exer2.js`
Calcula o fatorial de um número inteiro não negativo usando um laço `for`. A entrada é validada: se o valor for negativo ou não inteiro, o programa pede outro número. Depois de cada cálculo, pergunta se o usuário quer continuar (`S/N`).

### 3️⃣ Verificação de Idades — `exer3.js`
A função `verificarIdades(anosNascimento, anoAtual)` recebe um array de anos de nascimento e o ano atual. Ela retorna um array com `"maior"`, `"menor"` ou `"inválido"` para cada pessoa. O usuário pode usar o exemplo pronto (`[2005, 1990, 2010, 1985, 2023]`) ou digitar os próprios anos.

### 4️⃣ Conversão de Moeda — `exer4.js`
Converte um valor em Reais para Dólares e Euros com as taxas fixas do enunciado:
- US$ 1 = R$ 5,70
- € 1 = R$ 6,10

Aceita tanto ponto quanto vírgula como separador decimal (`123.45` ou `123,45`).

### 5️⃣ FizzBuzz — `exer5.js`
Recebe um número inteiro e imprime `fizz` se ele for múltiplo de 3, `buzz` se for múltiplo de 5 e `fizzbuzz` se for múltiplo dos dois.

### 6️⃣ Fibonacci — `exer6.js`
Mostra os `n` primeiros termos da sequência de Fibonacci, calculados por uma função **recursiva** `fibonacci(n)`. A função usa **memoização**: cada termo é calculado só uma vez, o que evita o crescimento exponencial de chamadas da recursão simples. Os termos são do tipo `BigInt`, o que mantém a precisão mesmo depois do 79º termo, quando os valores passam do maior inteiro exato do tipo `Number`.

### 7️⃣ Palíndromos — `exer7.js`
Verifica se uma palavra ou frase é um palíndromo. Antes de comparar a string com a sua versão invertida, o programa passa tudo para minúsculas, remove os acentos mantendo a letra (`ó` vira `o`, com `normalize('NFD')`) e tira espaços e pontuação com uma expressão regular. Assim, frases como "Ótimo, só? Mito" são reconhecidas corretamente.

### 8️⃣ Livros por Categoria — `exer8.js`
A partir da constante `booksByCategory` dada no enunciado, a função `countBooksInCategory()` devolve um objeto com cada categoria e a quantidade de livros dela:
```js
{ Romance: 3, Fantasia: 4, Suspense: 2, 'Ficção Científica': 5 }
```

### 9️⃣ Autores Únicos — `exer9.js`
Usa a mesma constante `booksByCategory`. A função `authors()` percorre todas as categorias e livros e devolve um array com os autores, sem repetições.

### 🔟 Central de Atendimento — `exer10.js`
Simula uma **fila (FIFO)** de clientes com um menu interativo:
1. Adicionar um novo cliente ao fim da fila (`push`)
2. Atender o primeiro cliente da fila (`shift`)
3. Sair

A cada volta, o menu mostra a fila de espera atualizada.

### 1️⃣1️⃣ Números em Ordem Crescente — `exer11.js`
Lê uma quantidade de números escolhida pelo usuário, de forma recursiva, e a função `countSorted(arr)` conta quantos elementos são maiores que o anterior.

### 1️⃣2️⃣ Elemento Único — `exer12.js`
A função `encontrarElementoUnico(arr)` acha o único elemento sem duplicata no array, comparando `indexOf` e `lastIndexOf`. O arquivo já vem com casos de teste:

| Entrada | Saída |
|---------|:-----:|
| `[1, 2, 3, 2, 1]` | `3` |
| `[4, 5, 6, 5, 4, 6, 7]` | `7` |
| `[10, 20, 10, 30, 20, 40, 30]` | `40` |
| `[300, 200, 100, 200, 100]` | `300` |
| `[2, 2, 4, 5, 4]` | `5` |

### 1️⃣3️⃣ Gerenciamento de Time de Futebol — `exer13.js`
Sistema com menu interativo para gerenciar um time. Cada jogador é um objeto com `nome`, `idade`, `posicao` e `pontuacao`. As funções são:
- `adicionarJogador()`: adiciona um jogador ao time
- `buscarPosicao()`: busca jogadores por posição, sem diferenciar maiúsculas de minúsculas (`filter`)
- `listarTime()`: mostra o time completo
- `calcularPontuacaoMedia()`: calcula a pontuação média do time (`reduce`)

---

## 🧠 Conceitos praticados

- Entrada e saída no terminal com `readline` e callbacks assíncronos
- Estruturas condicionais (`if/else`, `switch`, operador ternário)
- Laços de repetição (`for`, `forEach`)
- Recursão (Fibonacci, leitura de dados e menus em loop)
- Validação de entrada do usuário
- Memoização e números grandes com `BigInt`
- Manipulação de arrays (`push`, `shift`, `map`, `filter`, `reduce`, `includes`, `indexOf`, `lastIndexOf`)
- Manipulação de objetos e arrays de objetos
- Estruturas de dados (filas FIFO)
- Expressões regulares, normalização Unicode e manipulação de strings
- Organização do código em funções com responsabilidade única

---

## 👤 Autor e Contato

**Cláudio Pires Salgado**\
Aprovado no **Processo Seletivo 26.1 da [{IN} Junior](https://injunior.com.br/)** 🚀

Estou sempre aberto a novas conexões! Se você quiser conversar sobre estes exercícios, sobre o Processo Seletivo ou sobre tecnologia em geral, fique à vontade para me chamar. Também tenho interesse em **oportunidades de trabalho, estágio e projetos**, seja para colaborar em algo já em andamento ou para tirar uma ideia nova do papel. Vamos conversar:

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/cl%C3%A1udio-pires-salgado-02157631b/)
[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Claudio0101-bit)

---

## 📄 Licença

Este projeto está sob a licença **MIT**. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.
