function KartaOgloszenia({ dane, onUsun }) {


    return (
        <article className="card">
            <div className="card-body">
                <h2 className="card-title">{dane.tytul}</h2>
                <p className="card-text">Numer ogłoszenia: {dane.id}</p>
                <p className="card-text">Przedmiot: {dane.przedmiot}</p>
                <p className="card-text">Klasa: {dane.klasa}</p>
                <p className="card-text">Stan: {dane.stan}</p>
                <p className="card-text">Cena: {dane.cena} PLN</p>
                <p className="card-text">
                    Status:{' '}
                    <span className={`badge ${dane.sprzedane ? 'bg-danger' : 'bg-success'}`}>
                    {dane.sprzedane ? 'Sprzedane' : 'Dostępne'}
                    </span>
                </p>
                 <button
          type="button"
          className="btn btn-danger"
          onClick={() => onUsun(dane.id)}
        >
          Usuń
        </button>
            </div>
        </article>
    )
}

export default KartaOgloszenia