import { useState } from 'react'

const PUSTA_FORMA = {
  tytul: '',
  przedmiot: 'Matematyka',
  stan: 'Nowy',
  klasa: '',
  cena: '',
  sprzedane: false,
}



function FormularzOgloszenia({ onDodaj }) {
  const [dane, setDane] = useState(PUSTA_FORMA)
  const [blad, setBlad] = useState('')

  function zmien(zmien) {
    const { name, value, type, checked } = zmien.target
    setDane({
      ...dane,
      [name]: type === 'checkbox' ? checked : value,
    })
  }

const handleChange = (e) => {
    const { tytul, value } = e.target;
    setDane({ ...dane, [tytul]: value });
  };

function wyslij(e) {
  e.preventDefault()

  const klasa = Number(dane.klasa)
  const cena = Number(dane.cena)
  const tytul = dane.tytul.trim()

   if (!tytul || !klasa || !cena) {
    setBlad('Wszystkie pola muszą być wypełnione')
    return
  }
  if (klasa < 1 || klasa > 8) {
    setBlad('Klasa musi być liczbą od 1 do 8')
    return
  }
  if (cena <= 0 || isNaN(cena) || cena > 1000) {
    setBlad('Cena musi być liczbą dodatnią i nie większą niż 1000')
    return
  }
   setBlad('')
  onDodaj({ ...dane })
  console.log(dane)
  setDane(PUSTA_FORMA)
}

  return (
    <div className="col-12 col-md-6 col-lg-4">
    <form onSubmit={wyslij}>
      <label htmlFor="tytul">Tytuł</label>
      <input
        type="text"
        id="tytul"
        name="tytul"
        className="form-control"
        value={dane.tytul}
        onChange={zmien}
      />

      <label htmlFor="przedmiot">Przedmiot</label>
      <select
        id="przedmiot"
        name="przedmiot"
        className="form-select"
        value={dane.przedmiot}
        onChange={zmien}
      >
        <option value="Matematyka">Matematyka</option>
        <option value="Fizyka">Fizyka</option>
        <option value="Chemia">Chemia</option>
        <option value="Biologia">Biologia</option>
        <option value="Język polski">Język polski</option>
      </select>

      <label htmlFor="stan">Stan</label>
      <select
        id="stan"
        name="stan"
        className="form-select"
        value={dane.stan}
        onChange={zmien}
      >
        <option value="Nowy">Nowy</option>
        <option value="Bardzo dobry">Bardzo dobry</option>
        <option value="Dobry">Dobry</option>
        <option value="Dostateczny">Dostateczny</option>
      </select>

      <label htmlFor="klasa">Klasa</label>
      <input
        type="number"
        id="klasa"
        name="klasa"
        className="form-control"
        value={dane.klasa}
        onChange={zmien}
      />

      <label htmlFor="cena">Cena</label>
      <input
        type="number"
        id="cena"
        name="cena"
        className="form-control"
        value={dane.cena}
        onChange={zmien}
      />

      <input
        type="checkbox"
        id="sprzedane"
        name="sprzedane"
        className="form-check-input"
        checked={dane.sprzedane}
        onChange={zmien}
      />
      <label htmlFor="sprzedane">Sprzedane</label>

        <button type="submit" className="btn btn-primary d-block mt-3">
            Dodaj 
        </button>
    </form>
        {blad && <div className="alert alert-danger mt-3">{blad}</div>}
  </div>
    
  )
}

export default FormularzOgloszenia