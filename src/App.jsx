import { useState } from 'react'
import './App.css'
import { Header } from './modulos/Header.jsx'
import { Content } from './modulos/Content.jsx'
import { Reservas } from './modulos/Reservas.jsx'
import { Perfil } from './modulos/Perfil.jsx'

function App() {
  const [pagina, setPagina] = useState('inicio');

  return (
    <>
      <Header cambiarPagina={setPagina} paginaActual={pagina} />
      
      {pagina === 'inicio' && <Content />}
      
      {pagina === 'reservas' && <Reservas volverAlInicio={() => setPagina('inicio')} />}
      
      {pagina === 'perfil' && <Perfil />}
    </>
  )
}

export default App