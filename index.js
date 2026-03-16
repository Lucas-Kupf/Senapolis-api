// Primeiro precisamos criar o app usando o express
const express = require("express")
const app = express()

// Permite aceitar JSON na requisição
app.use(express.json())

const filmes = [
    {
        id: 1,
        title: "Homem-Aranha: Através do Aranhaverso",
        description: "Nesta aventura, Miles Morales é transportado através do Multiverso, onde une forças com Gwen Stacy e uma equipe de elite de Pessoas-Aranha (a Sociedade Aranha), liderada por Miguel O'Hara (Homem-Aranha 2099). O conflito surge quando os heróis divergem sobre como enfrentar uma nova ameaça, o vilão Mancha, e como lidar com os eventos canônicos que definem a existência de cada Homem-Aranha.",
        genre: "Ação",
        image: "https://www.ingresso.com/filme/homem-aranha-atraves-do-aranhaverso",
        releaseYear: "2024"
    }
]
const series = [
    {
        id: 1,
        title: "Round 6 1,2 & 3",
        description: "Acompanhamos centenas de jogadores endividados que aceitam um convite misterioso para competir por um prêmio milionário (₩45,6 bilhões). O protagonista Seong Gi-hun (interpretado por Lee Jung-jae) começa como um homem desesperado e termina a jornada tentando expor os segredos sombrios dos organizadores, os VIPs, e do Front Man.",
        genre: "Suspense",
        image: "https://www.mercadolivre.com.br/round-6--poster-gigante-oficial/up/MLBU1970218237",
        releaseYear: "2021"
    }
]
// Listar Filmes (com filtro por gênero)
app.get("/filmes", (req, res) => {
const { genre } = req.query

    if (genre) {
        const filtrados = filmes.filter(f => f.genre.toLowerCase() === genre.toLowerCase())
        return res.json(filtrados)
    }

    return res.json(filmes)
})
// Buscar filme por ID
app.get("/filmes/:id", (req, res) => {

    const id = Number(req.params.id)

    const filme = filmes.find(f => f.id === id)

    if (!filme) {
        return res.status(404).json({ message: "Filme não encontrado" })
    }

    return res.json(filme)
})
// Criar um novo filme
app.post("/filmes", (req, res) => {
        const { title, description, image, genre, releaseYear } = req.body

    if (!title || !description || !image || !genre || !releaseYear) {
        return res.status(400).json({
            message: "Todas as propriedades são obrigatórias"
        })
    }

    if (title.length <= 1) {
        return res.status(400).json({
            message: "O título deve ter mais de 1 caractere"
        })
    }

    const novoFilme = {
        id: filmes.length + 1,
        title,
        description,
        image,
        genre,
        releaseYear
    }

    filmes.push(novoFilme)

    return res.status(201).json(novoFilme)
})
// Listar Series (com filtro por gênero)
app.get("/series", (req, res) => {
const { genre } = req.query

    if (genre) {
        const filtrados = series.filter(f => f.genre.toLowerCase() === genre.toLowerCase())
        return res.json(filtrados)
    }

    return res.json(series)
})
// Buscar serie por ID
app.get("/series/:id", (req, res) => {

    const id = Number(req.params.id)

    const serie = series.find(f => f.id === id)

    if (!serie) {
        return res.status(404).json({ message: "Serie não encontrada" })
    }

    return res.json(serie)
})
// Criar uma nova serie
app.post("/series", (req, res) => {
        const { title, description, image, genre, releaseYear } = req.body

    if (!title || !description || !image || !genre || !releaseYear) {
        return res.status(400).json({
            message: "Todas as propriedades são obrigatórias"
        })
    }

    if (title.length <= 1) {
        return res.status(400).json({
            message: "O título deve ter mais de 1 caractere"
        })
    }

    const novaSerie = {
        id: series.length + 1,
        title,
        description,
        image,
        genre,
        releaseYear
    }

    series.push(novaSerie)

    return res.status(201).json(novaSerie)
})

// Segundo passo, colocar o servidor para rodar
app.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000")
})