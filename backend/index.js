import express from 'express'
import cors from 'cors'
import path from 'path'
import { fileURLToPath } from 'url'

const app = express()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

app.use(cors())
app.use(express.json())
// ============================
// BANCO DE DADOS (ARRAYS)
// ============================

let alunos = []
let cursos = []
let professores = []

// ============================
// CRUD DE ALUNOS
// ============================

// READ - Listar alunos
app.get('/alunos', (req, res) => {
    res.json(alunos)
})

// READ - Buscar aluno por ID
app.get('/alunos/:id', (req, res) => {
    const id = Number(req.params.id)

    const aluno = alunos.find(a => a.id === id)

    if (!aluno) {
        return res.status(404).json({
            mensagem: 'Aluno não encontrado'
        })
    }

    res.json(aluno)
})

// CREATE - Cadastrar aluno
app.post('/alunos', (req, res) => {
    const { nome, curso } = req.body

    if (!nome || !curso) {
        return res.status(400).json({
            mensagem: 'Informe nome e curso'
        })
    }

    const novoAluno = {
        id: alunos.length > 0
            ? Math.max(...alunos.map(a => a.id)) + 1
            : 1,
        nome,
        curso
    }

    alunos.push(novoAluno)

    res.status(201).json(novoAluno)
})

// UPDATE - Atualizar aluno
app.put('/alunos/:id', (req, res) => {
    const id = Number(req.params.id)

    const aluno = alunos.find(a => a.id === id)

    if (!aluno) {
        return res.status(404).json({
            mensagem: 'Aluno não encontrado'
        })
    }

    const { nome, curso } = req.body

    if (!nome || !curso) {
        return res.status(400).json({
            mensagem: 'Informe nome e curso'
        })
    }

    aluno.nome = nome
    aluno.curso = curso

    res.json(aluno)
})

// DELETE - Excluir aluno
app.delete('/alunos/:id', (req, res) => {
    const id = Number(req.params.id)

    const indice = alunos.findIndex(a => a.id === id)

    if (indice === -1) {
        return res.status(404).json({
            mensagem: 'Aluno não encontrado'
        })
    }

    alunos.splice(indice, 1)

    res.json({
        mensagem: 'Aluno excluído com sucesso'
    })
})

// ============================
// CURSOS
// ============================

app.get('/cursos', (req, res) => {
    res.json(cursos)
})

app.get('/cursos/:id', (req, res) => {
    const curso = cursos.find(c => c.id === Number(req.params.id))

    if (!curso) {
        return res.status(404).json({ mensagem: 'Curso não encontrado' })
    }

    res.json(curso)
})

app.post('/cursos', (req, res) => {
    const novoCurso = {
        id: cursos.length + 1,
        ...req.body
    }

    cursos.push(novoCurso)

    res.status(201).json(novoCurso)
})

app.put('/cursos/:id', (req, res) => {
    const id = Number(req.params.id)

    const curso = cursos.find(c => c.id === id)

    if (!curso) {
        return res.status(404).json({
            mensagem: 'Curso não encontrado'
        })
    }

    Object.assign(curso, req.body)

    curso.id = id

    res.json({
        mensagem: 'Curso atualizado com sucesso',
        curso
    })
})
  
app.delete('/cursos/:id', (req, res) => {
    const id = Number(req.params.id)

    const indice = cursos.findIndex(c => c.id === id)

    if (indice === -1) {
        return res.status(404).json({
            mensagem: 'Curso não encontrado'
        })
    }

    cursos.splice(indice, 1)

    res.json({
        mensagem: 'Curso excluído com sucesso'
    })
})

// ============================
// PROFESSORES
// ============================

app.get('/professores', (req, res) => {
    res.json(professores)
})

app.get('/professores/:id', (req, res) => {
    const professor = professores.find(p => p.id === Number(req.params.id))

    if (!professor) {
        return res.status(404).json({ mensagem: 'Professor não encontrado' })
    }

    res.json(professor)
})

app.post('/professores', (req, res) => {
    const novoProfessor = {
        id: professores.length + 1,
        ...req.body
    }

    professores.push(novoProfessor)

    res.status(201).json(novoProfessor)
})

app.put('/professores/:id', (req, res) => {
    const id = Number(req.params.id)

    const professor = professores.find(p => p.id === id)

    if (!professor) {
        return res.status(404).json({
            mensagem: 'Professor não encontrado'
        })
    }

    Object.assign(professor, req.body)

    professor.id = id

    res.json({
        mensagem: 'Professor atualizado com sucesso',
        professor
    })
})

app.delete('/professores/:id', (req, res) => {
    const id = Number(req.params.id)

    const indice = professores.findIndex(p => p.id === id)

    if (indice === -1) {
        return res.status(404).json({
            mensagem: 'Professor não encontrado'
        })
    }

    professores.splice(indice, 1)

    res.json({
        mensagem: 'Professor excluído com sucesso'
    })
})

// ============================
// CONECTAR FRONTEND REACT
// ============================

const frontendPath = path.join(
    __dirname,
    '../frontend/react/dist'
)

// Entregar os arquivos do React
app.use(express.static(frontendPath))

// Entregar o React nas demais rotas
app.get('/{*splat}', (req, res) => {
    res.sendFile(path.join(frontendPath, 'index.html'))
})

// ============================
// INICIAR SERVIDOR
// ============================

app.listen(3001, () => {
    console.log('Servidor rodando em http://localhost:3001')
})