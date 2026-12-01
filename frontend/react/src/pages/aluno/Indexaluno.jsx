import { useState } from 'react'
import './Stylealuno.css'
import Lixeira from '../../assets/lixeira.png'

function Aluno() {
  return <>

    <div className="aluno">
      <form>
        <h1>aluno</h1>
        <input placeholder="ID do aluno" name="ID do aluno" type="number" />
        <input placeholder="Nome do aluno" name="Nome do aluno" type="text" />
        <input placeholder="Curso" name="Curso" type="text" />
        <button type="button">cadastras aluno</button>
      </form>
   <div> 
    <div> 
      <p>ID do aluno:</p>
      <p>Nome do aluno:</p>
      <p>Curso:</p>
    </div>
    <button>
<img src={Lixeira} alt="lixeira" />
    </button>
   </div>
    </div>,

    </>
}
export default Aluno