import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className="naglowek">
      <h1 className="container py-4 text-center">Gielda Podrencznikow</h1>
    </div>

    <div className="Opis">
      <p className="container py-4 text-center">Krotki Opis</p>
    </div>
    </>
  )
}

export default App
