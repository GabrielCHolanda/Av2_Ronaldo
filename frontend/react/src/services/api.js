
const API_URL = 'http://localhost:3001'

// =========================
// ALUNOS
// =========================

// Buscar todos os alunos
export async function buscarAlunos() {
  const resposta = await fetch(`${API_URL}/alunos`)

  if (!resposta.ok) {
    throw new Error('Erro ao buscar alunos')
  }

  return await resposta.json()
}

// Buscar aluno por ID
export async function buscarAlunoPorId(id) {
  const resposta = await fetch(`${API_URL}/alunos/${id}`)

  if (!resposta.ok) {
    throw new Error('Erro ao buscar aluno')
  }

  return await resposta.json()
}

// Cadastrar aluno
export async function cadastrarAluno(dados) {
  const resposta = await fetch(`${API_URL}/alunos`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(dados)
  })

  if (!resposta.ok) {
    throw new Error('Erro ao cadastrar aluno')
  }

  return await resposta.json()
}

// Atualizar aluno
export async function atualizarAluno(id, dados) {
  const resposta = await fetch(`${API_URL}/alunos/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(dados)
  })

  if (!resposta.ok) {
    throw new Error('Erro ao atualizar aluno')
  }

  return await resposta.json()
}

// Excluir aluno
export async function excluirAluno(id) {
  const resposta = await fetch(`${API_URL}/alunos/${id}`, {
    method: 'DELETE'
  })

  if (!resposta.ok) {
    throw new Error('Erro ao excluir aluno')
  }

  return await resposta.json()
}

// =========================
// CURSOS
// =========================

// Buscar todos os cursos
export async function buscarCursos() {
  const resposta = await fetch(`${API_URL}/cursos`)

  if (!resposta.ok) {
    throw new Error('Erro ao buscar cursos')
  }

  return await resposta.json()
}

// Buscar curso por ID
export async function buscarCursoPorId(id) {
  const resposta = await fetch(`${API_URL}/cursos/${id}`)

  if (!resposta.ok) {
    throw new Error('Erro ao buscar curso')
  }

  return await resposta.json()
}

// Cadastrar curso
export async function cadastrarCurso(dados) {
  const resposta = await fetch(`${API_URL}/cursos`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(dados)
  })

  if (!resposta.ok) {
    throw new Error('Erro ao cadastrar curso')
  }

  return await resposta.json()
}

// Atualizar curso
export async function atualizarCurso(id, dados) {
  const resposta = await fetch(`${API_URL}/cursos/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(dados)
  })

  if (!resposta.ok) {
    throw new Error('Erro ao atualizar curso')
  }

  return await resposta.json()
}

// Excluir curso
export async function excluirCurso(id) {
  const resposta = await fetch(`${API_URL}/cursos/${id}`, {
    method: 'DELETE'
  })

  if (!resposta.ok) {
    throw new Error('Erro ao excluir curso')
  }

  return await resposta.json()
}

// =========================
// PROFESSORES
// =========================

// Buscar todos os professores
export async function buscarProfessores() {
  const resposta = await fetch(`${API_URL}/professores`)

  if (!resposta.ok) {
    throw new Error('Erro ao buscar professores')
  }

  return await resposta.json()
}

// Buscar professor por ID
export async function buscarProfessorPorId(id) {
  const resposta = await fetch(`${API_URL}/professores/${id}`)

  if (!resposta.ok) {
    throw new Error('Erro ao buscar professor')
  }

  return await resposta.json()
}

// Cadastrar professor
export async function cadastrarProfessor(dados) {
  const resposta = await fetch(`${API_URL}/professores`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(dados)
  })

  if (!resposta.ok) {
    throw new Error('Erro ao cadastrar professor')
  }

  return await resposta.json()
}

// Atualizar professor
export async function atualizarProfessor(id, dados) {
  const resposta = await fetch(`${API_URL}/professores/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(dados)
  })

  if (!resposta.ok) {
    throw new Error('Erro ao atualizar professor')
  }

  return await resposta.json()
}

// Excluir professor
export async function excluirProfessor(id) {
  const resposta = await fetch(`${API_URL}/professores/${id}`, {
    method: 'DELETE'
  })

  if (!resposta.ok) {
    throw new Error('Erro ao excluir professor')
  }

  return await resposta.json()
}
