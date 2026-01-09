/*
    Exercício 9 do Desafio Técnico - Processo Seletivo da IN Junior
    Autor: Cláudio Pires Salgado

    Programa de Retorno de Autores.
    Utiliza a constante booksByCategory fornecida.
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

function authors() {
    // Array para armazenar os autores únicos
    let allAuthors = [];

    // Percorre todas as Categorias e todos os Livros para coletar os autores
    booksByCategory.forEach(obj => {
        obj.books.forEach(book => {
            if (!allAuthors.includes(book.author)) {
                allAuthors.push(book.author);
            }
        });
    });
    
    // Retorna o Array de Autores Únicos
    return allAuthors;
}

// Exibe o resultado no console
console.log(authors());
