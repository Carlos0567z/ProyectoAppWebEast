import './Header.css'

export function Header({ cambiarPagina, paginaActual }) {
  
  const navegar = (e, ruta) => {
    e.preventDefault();
    cambiarPagina(ruta);
  };

  return (
    <header className="styleHeader">
      <h1 className="H1header" onClick={(e) => navegar(e, 'inicio')} style={{cursor: 'pointer'}}>
        Eat & Rest
      </h1>
      
      <nav className="navHeader">
        <a 
          href="#" 
          onClick={(e) => navegar(e, 'reservas')}
          className={paginaActual === 'reservas' ? 'activo' : ''}
        >
          Mis reservas
        </a>

        <a 
          href="#" 
          className={`iconoHeader ${paginaActual === 'perfil' ? 'activo' : ''}`}
          onClick={(e) => navegar(e, 'perfil')}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-3-3.87"/>
            <path d="M4 21v-2a4 4 0 0 1 3-3.87"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
        </a>
      </nav>
    </header>
  )
}