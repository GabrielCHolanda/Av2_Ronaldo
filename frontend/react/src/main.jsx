
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import './index.css'

import Home from './pages/home/Indexhome'
import Aluno from './pages/aluno/Indexaluno'
import Professor from './pages/professor/Indexprofessor'
import Curso from './pages/curso/Indexcurso'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/aluno" element={<Aluno />} />
        <Route path="/professor" element={<Professor />} />
        <Route path="/curso" element={<Curso />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
)
