
import { useState, useEffect } from 'react'
import './Stylealuno.css'
import Lixeira from '../../assets/lixeira.png'

import {
  buscarAlunos,
  cadastrarAluno,
  excluirAluno
} from '../../services/api'

function Aluno() {
  const [alunos, setAlunos] = useState([])
  const [nome, setNome] = useState('')
  const [curso, setCurso] = useState('')
  const [erro, setErro] = useState('')

  // Buscar alunos no Backend
  async function carregarAlunos() {
    try {
      const dados = await buscarAlunos()
      setAlunos(dados)
      setErro('')
    } catch (error) {
      console.error(error)
      setErro('Erro ao carregar alunos.')
    }
  }

  // Executar quando abrir a página
  useEffect(() => {
    carregarAlunos()
  }, [])

  // Cadastrar aluno
  async function handleCadastrar(event) {
    event.preventDefault()

    if (!nome.trim() || !curso.trim()) {
      setErro('Preencha o nome e o curso.')
      return
    }

    try {
      await cadastrarAluno({
        nome: nome,
        curso: curso
      })

      setNome('')
      setCurso('')
      setErro('')

      await carregarAlunos()

    } catch (error) {
      console.error(error)
      setErro('Erro ao cadastrar aluno.')
    }
  }

  // Excluir aluno
  async function handleExcluir(id) {
    try {
      await excluirAluno(id)
      await carregarAlunos()
    } catch (error) {
      console.error(error)
      setErro('Erro ao excluir aluno.')
    }
  }

  return (
    <div className="aluno">

      <form onSubmit={handleCadastrar}>
        <h1>aluno</h1>

        <input
          placeholder="Nome do aluno"
          name="nome"
          type="text"
          value={nome}
          onChange={(event) => setNome(event.target.value)}
        />

        <input
          placeholder="Curso"
          name="curso"
          type="text"
          value={curso}
          onChange={(event) => setCurso(event.target.value)}
        />

        <button type="submit">
          Cadastrar aluno
        </button>
      </form>

      {erro && <p>{erro}</p>}

      <div className="lista-alunos">
        {alunos.map((aluno) => (
          <div className="aluno-card" key={aluno.id}>

            <div>
              <p>ID do aluno: {aluno.id}</p>
              <p>Nome do aluno: {aluno.nome}</p>
              <p>Curso: {aluno.curso}</p>
            </div>

            <button
              type="button"
              onClick={() => handleExcluir(aluno.id)}
            >
              <img src={Lixeira} alt="Excluir aluno" />
            </button>

          </div>
        ))}
      </div>

    </div>
  )
}

export default Aluno
