// Importa o framework express que foi instalado pelo npm
// Aqui estamos dizendo: "Quero usar o express dentro do arquivo server.js"
// require(): importe o modulo express, que se encontra dentro da pasta node_modules

const express = require('express')

// Cria a aplicação (Nosso servidor)
// é como se estivessemos ligando a máquina do servidor
// A partir daqui, a variável app vai controlar tudo
const app = express()

// Adicionando Middleware
app.use(express.json())

// Para criarmos uma rota: 

// servidor.método("caminho", (req, res) => {
//    código a ser executado
// })

// Rota principal que manda a mensagem 'Api de filmes' para o cliente
app.get('/', (req, res) => {
    res.send('API de Filmes')
})

// Banco de dados fictício
const filmes = [
    {
        id: 1,
        titulo: "Senhor dos Anéis",
        genero: "Fantasia"
    },

    {
        id: 2,
        titulo: "Premonição",
        genero: "Terror"
    },

    {
        id: 3,
        titulo: "Os Incríveis",
        genero: "Animação"
    }
]

// Rota de filmes
app.get('/filmes', (req, res) => {
    res.send(filmes)
})

// Rota GET com Parâmetros de Rota
// Permite buscar um filme(informação) específico pelo ID

app.get('/filmes/:id', (req, res) => {

    const id = Number(req.params.id)
    // Se eu acessasse /filmes/3
    // Então ficaria: req.params.id = "3"

    const filmeEncontrado = filmes.find( filmes => filmes.id === id )

    res.json(filmeEncontrado)
})

// req: requisição
// params: parâmetros da rota
// id: nome que eu dei no :id

// Criação da rota post para cadastrar/enviar filmes
app.post('/filmes', (req, res) => {
    
    const novoFilme = {
        id: filmes.length + 1,
        titulo: req.body.titulo,
        genero: req.body.genero
    }

    filmes .push(novoFilme)

   // res.send("Filme cadastrado com sucesso :)")
      res.send(`Filme ${novoFilme.titulo} cadastrado com sucesso!`)


})

// Banco de Dados Fictício de Séries

const series = [
    {
        id: 1,
        titulo: "Breaking Bad",
        genero: "Drama"
    },

    {
        id: 2,
        titulo: "Greys Anatomy",
        genero: "Drama"
    },

    {
        id: 3,
        titulo: "The Mentalist",
        genero: "Drama/Policial"
    },

    {
        id: 4,
        titulo: "Friends",
        genero: "Comédia"
    },

    {
        id: 5,
        titulo: "Todo mundo odeia o Chris",
        genero: "Comédia"
    },

    {
        id: 6,
        titulo: "Stranger Things",
        genero: "Ficção Científica"
    },

    {
        id: 7,
        titulo: "Arcane",
        genero: "Animação"
    },

    {
        id: 8,
        titulo: "Game of Thrones",
        genero: "Fantasia"
    },

    {
        id: 9,
        titulo: "Sandman",
        genero: "Fantasia"
    },

    {
        id: 10,
        titulo: "One Piece: Live Action",
        genero: "Ação"
    }
]

app.get('/series', (req, res) => {
    res.send(series)
})

app.post('/series', (req, res) => {
    
    const novaSerie = {
        id: series.length + 1,
        titulo: req.body.titulo,
        genero: req.body.genero
    }

    series.push(novaSerie)

    res.send(`Série ${novaSerie.titulo} cadastrada com sucesso!!`)

})







// Define a porta onde o servidor vai rodar
const PORT = 3000 

// Servidor app, escute (listen) a nossa porta, e execute a função
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta http://localhost:${PORT}`)
})