
import { Link } from 'react-router-dom'
import './Stylehome.css'

function Home() {
  return (
    <div className="home-container">

      <header className="home-header">
        <h1>AVF Ronaldo</h1>
        <p>Sistema de gerenciamento acadêmico</p>
      </header>

      <main className="home-main">
        <h2>Bem-vindo!</h2>
        <p>Escolha uma opção abaixo:</p>

        <div className="home-botoes">

          <Link to="/aluno" className="home-button">
            Aluno
          </Link>

          <Link to="/professor" className="home-button">
            Professor
          </Link>

          <Link to="/curso" className="home-button">
            Curso
          </Link>

        </div>
      </main>

    </div>
  )
}

export default Home
