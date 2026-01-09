/*
    Exercício 8 do Desafio Técnico - Processo Seletivo da IN Junior
    Autor: Cláudio Pires Salgado

    Programa de Contagem de Livros por Categoria
    Utiliza a constante "booksByCategory" fornecida.
*/

// Dados fornecidos: constante "booksByCategory" -> Lista de Livros por Categoria
const booksByCategory = [
    {
    category: "Romance",
    books: [
                {
                    title: "O Sol Também é Uma Estrela",
                    author: "Nicola Yoon",
                },
                {
                    title: "O Noivo da Minha Melhor Amiga",
                    author: "Emily Gin",
                },
                {
                    title: "Orgulho e Preconceito",
                    author: "Jane Austen",
                },
        ],
    },
    {
        category: "Fantasia",
        books: [
            {
                title: "Harry Potter e a Pedra Filosofal",
                author: "J.K. Rowling",
            },
            {
                title: "O Hobbit",
                author: "J.R.R. Tolkien",
            },
            {
                title: "Eragon",
                author: "Christopher Paolini",
            },
            {
                title: "O Nome do Vento",
                author: "Patrick Rothfuss",
            },
        ],
    },
    {
        category: "Suspense",
        books: [
            {
                title: "A Garota no Trem",
                author: "Paula Hawkins",
            },
            {
                title: "O Silêncio dos Inocentes",
                author: "Thomas Harris",
            },
        ],
    },
    {
        category: "Ficção Científica",
        books: [
            {
                title: "Duna",
                author: "Frank Herbert",
            },
            {
                title: "Neuromancer",
                author: "William Gibson",
            },
            {
                title: "Fundação",
                author: "Isaac Asimov",
            },
            {
                title: "1984",
                author: "George Orwell",
            },
            {
                title: "O Fim da Infância",
                author: "Arthur C. Clarke",
            },
        ],
    },
];

// Função para contar o número de livros em cada categoria, retornando um objeto com as categorias como chaves e a contagem de livros como valores.
function countBooksInCategory() {
    // Objeto para armazenar a contagem de livros por categoria
    let estoque = {};
    
    // Percorre cada categoria e pega a quantidade de livros
    booksByCategory.forEach(obj => {estoque[obj.category] = obj.books.length;});

    // Retorna o objeto com a contagem de livros por categoria
    return estoque;
}

// Exibe o resultado no console
console.log(countBooksInCategory());

