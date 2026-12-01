import { useState } from 'react'
import './Styleprofessor.css'
import Lixeira from '../../assets/lixeira.png'
import {
  buscarAlunos,
  cadastrarAluno,
  excluirAluno
} from '../../services/api'

function Professor() {
  return  <div className="professor">
      <form>
        <h1>professor</h1>
        <input placeholder="ID do professor" name="ID do professor" type="number" />
        <input placeholder="Nome do professor" name="Nome do professor" type="text" />
        <input placeholder="Área de especialização" name="area" type="text" />
        <button type="button">cadastras professor</button>
      </form>
    <div> 
    <div> 
      <p>ID do professor:</p>
      <p>Nome do professor:</p>
      <p>area:</p>
    </div>
     <button>
<img src={Lixeira} alt="lixeira" />
    </button>
   </div>
    </div>
}

export default Professor