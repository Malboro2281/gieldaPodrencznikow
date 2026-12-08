import { useState } from 'react'

function FormularzOgloszenia() {
  const [dane, setDane] = useState({
    tytul: '',
    przedmiot: 'Matematyka',
    stan: 'Nowy',
    klasa: '',
    cena: '',
    sprzedane: false,
  })

  function zmien(zmien) {
    const { name, value, type, checked } = zmien.target
    setDane({
      ...dane,
      [name]: type === 'checkbox' ? checked : value,
    })
  }

  function wyslij(e) {
  e.preventDefault()
  onDodaj({ ...dane, klasa: Number(dane.klasa), cena: Number(dane.cena) })
}

  return (
    <form onSubmit={wyslij} className="col-12 col-md-6 col-lg-4">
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
    
    
  )
}

export default FormularzOgloszenia