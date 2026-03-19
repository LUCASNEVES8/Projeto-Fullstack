const express = require('express')
const sequelize = require('./database/bd.js')
const cors = require('cors')
const livroControllers = require('./controllers/LivroControllers.js')

const app = express()
const PORT = 3000

app.use(express.json())
app.use(cors())

app.use('/livros', livroControllers)

async function startServer(){
    try {
        await sequelize.authenticate()
        console.log('Conexão com MySQL estabelecida.')
        await sequelize.sync()
        app.listen(PORT, () => {
            console.log(`Servidor rodando na porta: ${PORT}`)
        })
    } catch (error) {
        console.log('Erro ao iniciar o servidor:', error)
    }
}
startServer()