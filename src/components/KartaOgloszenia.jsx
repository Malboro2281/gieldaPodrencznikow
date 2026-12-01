function KartaOgloszenia({ dane }) {
    return (
        <article className="card">
            <div className="card-body">
                <h2 className="card-title">{dane.tytul}</h2>
                <p className="card-text">Numer ogłoszenia: {dane.id}</p>
                {/* <p className="card-text">Przedmiot: {dane.przedmiot}</p>
                <p className="card-text">Klasa: {dane.klasa}</p>
                <p className="card-text">Stan: {dane.stan}</p>
                <p className="card-text">Cena: {dane.cena} PLN</p>
                <p className="card-text">
                    Status: {dane.sprzedane ? 'Sprzedane' : 'Dostępne'}
                </p> */}
            </div>
        </article>
    )
}

export default KartaOgloszenia