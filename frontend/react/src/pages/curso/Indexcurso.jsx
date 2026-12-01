
import { useState } from 'react'
import './Stylecurso.css'
import Lixeira from '../../assets/lixeira.png'
import {
  buscarCursos,
  cadastrarCurso,
  atualizarCurso,
  excluirCurso
} from '../../services/api'

function Curso() {
  return  <div className="curso">
      <form>
        <h1>curso</h1>
        <input placeholder="ID do curso" name="ID do curso" type="number" />
        <input placeholder="Nome do curso" name="Nome do curso" type="text" />
        <input placeholder="Duração" name="duracao" type="text" />
        <button type="button">cadastras curso</button>
      </form>
    <div> 
    <div> 
      <p>ID do curso:</p>
      <p>Nome do curso:</p>
      <p>duracao:</p>
    </div>
     <button>
<img src={Lixeira} alt="lixeira" />
    </button>
   </div>
    </div>

} 

export default Curso