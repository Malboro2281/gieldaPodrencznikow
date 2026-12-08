import { useState } from 'react'
import './App.css'
import Naglowek from './Naglowek.jsx'
import ogloszenia from '../dane.js'
import KartaOgloszenia from './KartaOgloszenia.jsx'
import FormularzOgloszenia from './FormularzOgloszenia.jsx'


function App() {
  
  const [tablica , setOgloszenia] = useState(ogloszenia)


function dodajOgloszenie(nowe) {
  setOgloszenia((poprzednie) => [
    ...poprzednie,
    { ...nowe, id: Math.max(0, ...poprzednie.map((o) => o.id)) + 1 },
  ])
}

  return (
    <>
    <Naglowek />
    <div className="Opis">
      <p className="container py-4 text-center">Krotki Opis</p>
    </div>
    <div className="container pb-4">
      <div className="row g-4">
        <FormularzOgloszenia onDodaj={dodajOgloszenie} />
        {tablica.map((ogloszenie) => (
          <div className="col-12 col-md-6 col-lg-4" key={ogloszenie.id}>
            <KartaOgloszenia dane={ogloszenie} />
              Status:{' '}
                  <span className={`badge ${ogloszenie.sprzedane ? 'bg-danger' : 'bg-success'}`}>
                    {ogloszenie.sprzedane ? 'Sprzedane' : 'Dostępne'}
                  </span>
          </div>
        ))}
      </div>
    </div>
    </>
  )
}

export default App
