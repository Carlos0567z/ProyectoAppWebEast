import './Header.css'

export function Header() {
  return (
    <header className="styleHeader">
      <h1 className="H1header">Eat & Rest</h1>
      <nav className="navHeader">
        <a href="">Mis reservas</a>
        <a href=""></a>
        <a href="" className="iconoHeader">
          <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-3-3.87"/>
            <path d="M4 21v-2a4 4 0 0 1 3-3.87"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
        </a>
      </nav>
    </header>
  )
}

