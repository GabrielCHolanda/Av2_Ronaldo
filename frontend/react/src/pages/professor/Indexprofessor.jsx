import { useEffect, useState } from 'react'
import './Styleprofessor.css'
import Lixeira from '../../assets/lixeira.png'

import {
  buscarProfessores,
  cadastrarProfessor,
  atualizarProfessor,
  excluirProfessor
} from '../../services/api'

function Professor() {
  const [registros, setRegistros] = useState([])
  const [nome, setNome] = useState('')
  const [area, setArea] = useState('')
  const [idEmEdicao, setIdEmEdicao] = useState(null)
  const [erro, setErro] = useState('')
  const [ocupado, setOcupado] = useState(true)

  async function carregarRegistros() {
    try {
      setRegistros(await buscarProfessores())
      setErro('')
    } catch {
      setErro('Erro ao carregar professores.')
    }
  }

  useEffect(() => {
    let ativo = true

    buscarProfessores()
      .then((dados) => {
        if (ativo) setRegistros(dados)
      })
      .catch(() => {
        if (ativo) setErro('Erro ao carregar professores.')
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
    setArea('')
    setIdEmEdicao(null)
  }

  function handleEditar(registro) {
    setNome(registro.nome)
    setArea(registro.area)
    setIdEmEdicao(registro.id)
    setErro('')
  }

  async function handleSalvar(event) {
    event.preventDefault()

    const dados = { nome: nome.trim(), area: area.trim() }
    if (!dados.nome || !dados.area) {
      setErro('Preencha os dois campos.')
      return
    }

    setOcupado(true)
    try {
      if (idEmEdicao === null) {
        await cadastrarProfessor(dados)
      } else {
        await atualizarProfessor(idEmEdicao, dados)
      }

      limparFormulario()
      await carregarRegistros()
    } catch {
      setErro('Erro ao salvar professor.')
    } finally {
      setOcupado(false)
    }
  }

  async function handleExcluir(id) {
    setOcupado(true)
    try {
      await excluirProfessor(id)
      if (id === idEmEdicao) limparFormulario()
      await carregarRegistros()
    } catch {
      setErro('Erro ao excluir professor.')
    } finally {
      setOcupado(false)
    }
  }

  return (
    <div className="professor">
      <form onSubmit={handleSalvar}>
        <h1>Professor</h1>
        <input
          aria-label="Nome do professor"
          placeholder="Nome do professor"
          name="nome"
          value={nome}
          onChange={(event) => setNome(event.target.value)}
          disabled={ocupado}
          required
        />
        <input
          aria-label="Área de especialização"
          placeholder="Área de especialização"
          name="area"
          value={area}
          onChange={(event) => setArea(event.target.value)}
          disabled={ocupado}
          required
        />
        <button type="submit" disabled={ocupado}>
          {idEmEdicao === null ? 'Cadastrar professor' : 'Salvar alterações'}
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
            <p>ID do professor: {registro.id}</p>
            <p>Nome do professor: {registro.nome}</p>
            <p>Área de especialização: {registro.area}</p>
          </div>
          <div>
            <button type="button" onClick={() => handleEditar(registro)} disabled={ocupado}>
              Editar
            </button>
            <button type="button" onClick={() => handleExcluir(registro.id)} disabled={ocupado}>
              <img src={Lixeira} alt="Excluir professor" />
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default Professor
