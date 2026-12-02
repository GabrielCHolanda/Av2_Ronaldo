import { useEffect, useState } from 'react'
import './Stylealuno.css'
import Lixeira from '../../assets/lixeira.png'

import {
  buscarAlunos,
  cadastrarAluno,
  atualizarAluno,
  excluirAluno
} from '../../services/api'

function Aluno() {
  const [registros, setRegistros] = useState([])
  const [nome, setNome] = useState('')
  const [curso, setCurso] = useState('')
  const [idEmEdicao, setIdEmEdicao] = useState(null)
  const [erro, setErro] = useState('')
  const [ocupado, setOcupado] = useState(true)

  async function carregarRegistros() {
    try {
      setRegistros(await buscarAlunos())
      setErro('')
    } catch {
      setErro('Erro ao carregar alunos.')
    }
  }

  useEffect(() => {
    let ativo = true

    buscarAlunos()
      .then((dados) => {
        if (ativo) setRegistros(dados)
      })
      .catch(() => {
        if (ativo) setErro('Erro ao carregar alunos.')
      })
      .finally(() => {
        if (ativo) setOcupado(false)
      })

    return () => {
      ativo = false
    }
  }, [])

  function limparFormulario() {
    setNome('')
    setCurso('')
    setIdEmEdicao(null)
  }

  function handleEditar(registro) {
    setNome(registro.nome)
    setCurso(registro.curso)
    setIdEmEdicao(registro.id)
    setErro('')
  }

  async function handleSalvar(event) {
    event.preventDefault()

    const dados = { nome: nome.trim(), curso: curso.trim() }
    if (!dados.nome || !dados.curso) {
      setErro('Preencha os dois campos.')
      return
    }

    setOcupado(true)
    try {
      if (idEmEdicao === null) {
        await cadastrarAluno(dados)
      } else {
        await atualizarAluno(idEmEdicao, dados)
      }

      limparFormulario()
      await carregarRegistros()
    } catch {
      setErro('Erro ao salvar aluno.')
    } finally {
      setOcupado(false)
    }
  }

  async function handleExcluir(id) {
    setOcupado(true)
    try {
      await excluirAluno(id)
      if (id === idEmEdicao) limparFormulario()
      await carregarRegistros()
    } catch {
      setErro('Erro ao excluir aluno.')
    } finally {
      setOcupado(false)
    }
  }

  return (
    <div className="aluno">
      <form onSubmit={handleSalvar}>
        <h1>Aluno</h1>
        <input
          aria-label="Nome do aluno"
          placeholder="Nome do aluno"
          name="nome"
          value={nome}
          onChange={(event) => setNome(event.target.value)}
          disabled={ocupado}
          required
        />
        <input
          aria-label="Curso"
          placeholder="Curso"
          name="curso"
          value={curso}
          onChange={(event) => setCurso(event.target.value)}
          disabled={ocupado}
          required
        />
        <button type="submit" disabled={ocupado}>
          {idEmEdicao === null ? 'Cadastrar aluno' : 'Salvar alterações'}
        </button>
        {idEmEdicao !== null && (
          <button type="button" onClick={limparFormulario} disabled={ocupado}>
            Cancelar edição
          </button>
        )}
      </form>

      {erro && <p role="alert">{erro}</p>}
      {registros.map((registro) => (
        <div key={registro.id}>
          <div>
            <p>ID do aluno: {registro.id}</p>
            <p>Nome do aluno: {registro.nome}</p>
            <p>Curso: {registro.curso}</p>
          </div>
          <div>
            <button type="button" onClick={() => handleEditar(registro)} disabled={ocupado}>
              Editar
            </button>
            <button type="button" onClick={() => handleExcluir(registro.id)} disabled={ocupado}>
              <img src={Lixeira} alt="Excluir aluno" />
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Aluno
