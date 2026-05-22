import express from "express";
import dotenv from "dotenv";
import cors from "cors";
// importar o express
 dotenv.config();
const app = express();
// adicionar o express no código
app.use(cors());

const bd = [
// array de livros (usado depois pelo get)
    {
        isbn: 9788535914849,
        titulo: "Dom Casmurro",
        genero: "Machado de Assis",
        autor: "Romance",
        paisorigem: "Brasil",
        ano: "1899",

    },
    {
        isbn: 9780140449266,
        titulo: "Crime e Castigo",
        genero: "Romance psicológico",
        autor: "Fiódor Dostoiévski",
        paisorigem: "Rússia",
        ano: "1866",
    },
    {
        isbn: 9780142437230,
        titulo: "Moby Dick",
        genero: "Aventura",
        autor: "Herman Melville",
        paisorigem: "EUA",
        ano: "1851",
    },
    {
        isbn: 9780141187761,
        titulo: "1984",
        genero: "Distopia",
        autor: "George Orwell",
        paisorigem: "REino Unido",
        ano: "1949",
    },
    {
        isbn: 9788520933102,
        titulo: "Grande Sertão: Veredas",
        genero: "Romance",
        autor: "João Guimarães Rosa",
        paisorigem: "Brasil",
        ano: "1956",
    },
    {
        isbn: 9780140449181,
        titulo: "A Divina Comédia",
        genero: "Poema épico",
        autor: "Dante Alighieri",
        paisorigem: "Itália",
        ano: "1320",
    },
    {
        isbn: 9780140449334,
        titulo: "Os Miseráveis",
        genero: "Romance histórico",
        autor: "Victor Hugo",
        paisorigem: "França",
        ano: "1862",
    },
    {
        isbn: 9780061120084,
        titulo: "O Sol é Para Todos",
        genero: "Romance",
        autor: "Harper Lee",
        paisorigem: "EUA",
        ano: "1960",
    },
    {
        isbn: 9788535910667,
        titulo: "O Alquimista",
        genero: "Romance espiritual",
        autor: "Paulo Coelho",
        paisorigem: "Brasil",
        ano: "1988",
    },
    {
        isbn: 9780140449198,
        titulo: "Ilíada",
        genero: "Épico",
        autor: "Homero",
        paisorigem: "Grécia",
        ano: "sec VIII a.C.",
    },
];//fim do array/bd interna

//rota da api da url do navegador: rota padrão
app.get("/", (request, response) => {
    response.send("<h1>Procure a obra desejada!</h1>");
});

app.get("/bd/titulo/:titulo", (request, response) => {
    const titulo = request.params.titulo;
    const resultado = bd.filter(p => p.titulo.toLowerCase().includes(titulo))
    response.status(200).json(resultado)

});
app.get("/bd/genero/:genero", (request, response) => {
    const genero = request.params.genero;
    const resultado = bd.filter(p => p.genero.toLowerCase().includes(genero))
    response.status(200).json(resultado)

});
app.get("/bd/preco/:ano", (request, response) => {
    const ano = request.params.ano;
    const resultado = bd.filter(p => p.ano.toLowerCase().includes(ano))
    response.status(200).json(resultado)

});

app.get("/bd", (request, response) => {
    //caminho da  url e mostra o array
    response.status(200).json(bd)
    // resposta da solicitação
});

app.get("/bd/:isbn", (request, response) => {
    //retorna o livro em específico pels isbn
    const isbn = parseInt(request.params.isbn);
    const item = bd.find(i => i.isbn == isbn);
    //procura a isbn  de acordo com a isbn pedida pelo usuario


    if (!item) {
        return response.status(404).json({
            mensagem: "isbn não encontrada!"
        })
    }
    response.status(200).json(item)
}); 




app.listen(process.env.PORTA, (request, response) => {
    //verifica constantemente se a porta 8000 teve atualizações de requerimento
    console.log(`Servisbnor rodando:http://127.0.0.1:${process.env.PORTA}`); 
    //usa crase pra que a porta seja variavel e nao string

});