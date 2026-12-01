import { useState } from 'react'
import './App.css'
import Naglowek from './Naglowek.jsx'
import ogloszenia from '../dane.js'
import KartaOgloszenia from './KartaOgloszenia.jsx'

function App() {
  
  const [count, setCount] = useState(0)

  return (
    <>
    <Naglowek />
    <div className="Opis">
      <p className="container py-4 text-center">Krotki Opis</p>
    </div>
    <div className="container pb-4">
      <KartaOgloszenia dane={ogloszenia[0]} />
    </div>
    </>
  )
}

export default App
