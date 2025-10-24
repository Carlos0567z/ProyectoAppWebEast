import { useState } from 'react'
import './App.css'
import { Header } from './modulos/Header.jsx'
import { Content } from './modulos/Content.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header/>
      <Content/>
    </>
  )
}

export default App
