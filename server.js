const express = require('express')
const cors = require('cors');
const db = require('./db')
const port = 3333
const app = express()


app.use(cors({
    origin: ['http://localhost:5500', 'http://127.0.0.1:5500']


}))
app.use(express.json())


const alunos = [
  {
      "nome": "Lalau",
      "idade": 17
  },
  {
      "nome": "Clarinha",
      "idade": 17
  },
  {
      "nome": "Catarina",
      "idade": 18
  }
]
// 
app.get("/alunos", (req, res) => {
    try {
        const [rows] = await db.query("SELECT id, nome, senha FROM alunos")

        res.json(rows)

    } catch (error) {
        console.error(error)

        res.status(500).json({
            error: "Erro ao buscar alunos"
    })
    }












})

app.post('/alunos', (req, res) => {
    const {nome, inputUpload} = req.body

    console.log (`Nome digitado:${nome} URL: ${inputUpload}`)
    //res.json({"nome": nome, "url": url})
})

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000")
})