export default function Card({ meny }) {
    return (
    <>
        <div className="cards container">
            {meny.map((s, i) => (
                <div key={s.id ?? i} id={s.id} className="cards column nowrap space-betwen">
                    <div className="cards row nowrap space-betwen">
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