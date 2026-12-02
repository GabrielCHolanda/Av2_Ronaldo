import { useEffect, useState } from 'react'
import './Stylecurso.css'
import Lixeira from '../../assets/lixeira.png'

import {
  buscarCursos,
  cadastrarCurso,
  atualizarCurso,
  excluirCurso
} from '../../services/api'

function Curso() {
  const [registros, setRegistros] = useState([])
  const [nome, setNome] = useState('')
  const [duracao, setDuracao] = useState('')
  const [idEmEdicao, setIdEmEdicao] = useState(null)
  const [erro, setErro] = useState('')
  const [ocupado, setOcupado] = useState(true)

  async function carregarRegistros() {
    try {
      setRegistros(await buscarCursos())
      setErro('')
    } catch {
      setErro('Erro ao carregar cursos.')
    }
  }

  useEffect(() => {
    let ativo = true

    buscarCursos()
      .then((dados) => {
        if (ativo) setRegistros(dados)
      })
      .catch(() => {
        if (ativo) setErro('Erro ao carregar cursos.')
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
    setDuracao('')
    setIdEmEdicao(null)
  }

  function handleEditar(registro) {
    setNome(registro.nome)
    setDuracao(registro.duracao)
    setIdEmEdicao(registro.id)
    setErro('')
  }

  async function handleSalvar(event) {
    event.preventDefault()

    const dados = { nome: nome.trim(), duracao: duracao.trim() }
    if (!dados.nome || !dados.duracao) {
      setErro('Preencha os dois campos.')
      return
    }

    setOcupado(true)
    try {
      if (idEmEdicao === null) {
        await cadastrarCurso(dados)
      } else {
        await atualizarCurso(idEmEdicao, dados)
      }

      limparFormulario()
      await carregarRegistros()
    } catch {
      setErro('Erro ao salvar curso.')
    } finally {
      setOcupado(false)
    }
  }

  async function handleExcluir(id) {
    setOcupado(true)
    try {
      await excluirCurso(id)
      if (id === idEmEdicao) limparFormulario()
      await carregarRegistros()
    } catch {
      setErro('Erro ao excluir curso.')
    } finally {
      setOcupado(false)
    }
  }

  return (
    <div className="curso">
      <form onSubmit={handleSalvar}>
        <h1>Curso</h1>
        <input
          aria-label="Nome do curso"
          placeholder="Nome do curso"
          name="nome"
          value={nome}
          onChange={(event) => setNome(event.target.value)}
          disabled={ocupado}
          required
        />
        <input
          aria-label="Duração"
          placeholder="Duração"
          name="duracao"
          value={duracao}
          onChange={(event) => setDuracao(event.target.value)}
          disabled={ocupado}
          required
        />
        <button type="submit" disabled={ocupado}>
          {idEmEdicao === null ? 'Cadastrar curso' : 'Salvar alterações'}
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
            <p>ID do curso: {registro.id}</p>
            <p>Nome do curso: {registro.nome}</p>
            <p>Duração: {registro.duracao}</p>
          </div>
          <div>
            <button type="button" onClick={() => handleEditar(registro)} disabled={ocupado}>
              Editar
            </button>
            <button type="button" onClick={() => handleExcluir(registro.id)} disabled={ocupado}>
              <img src={Lixeira} alt="Excluir curso" />
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Curso