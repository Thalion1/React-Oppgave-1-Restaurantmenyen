export default function Card({ meny }) {
    return (
    <>
        <div className="card-container">
            {meny.map((s, i) => (
                <div key={s.id ?? i} id={s.id} className="card">
                    <div className="card-title">
                        <h2>{s.tittel}</h2>
                        <p>{s.pris}test</p>
                    </div>
                    <p>{s.ingredienser}</p>
                    <p>{s.kategori}</p>
                </div>
            ))}
        </div>
    </>
    );
}