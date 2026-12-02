import { useState } from "react"

export default function NewSongPage() {

    const [fields, setFields] = useState({
        title: '',
        artist: '',
        lyrics: '',
        releaseDate: new Date().getFullYear(),
        genreId: 0,
    })

    return (
        <section className="flex-grow-1 bg-primary bg-opacity-75 bg-gradient p-3">
            <h2 className="display-3 fw-bold">Aggiungi brani al catalogo</h2>
            <form className="container border my-3 p-3 rounded-4 text-bg-dark bg-gradient">
                <div className="mb-3">
                    <label className="form-label" htmlFor="title">titolo del brano</label>
                    <input className="form-control" type="text" name="" id="title" value={fields.title} onChange={e => setFields(prev => ({ ...prev, title: e.target.value }))} />
                </div>

                <div className="mb-3">
                    <label className="form-label" htmlFor="artist">Nome artista</label>
                    <input className="form-control" type="text" name="" id="artist" value={fields.artist} onChange={e => setFields(prev => ({ ...prev, artist: e.target.value }))} />
                </div>

                <div className="mb-3">
                    <label className="form-label" htmlFor="lyrics">testo del brano</label>
                    <textarea className="form-control" type="text" name="" id="lyrics" value={fields.lyrics} onChange={e => setFields(prev => ({ ...prev, lyrics: e.target.value }))} ></textarea>
                </div>

                <div className="mb-3">
                    <label className="form-label" htmlFor="releaseDate">Anno uscita brano</label>
                    <input className="form-control" type="number" min={1900} max={new Date().getFullYear()} name="" id="releaseDate" value={fields.releaseDate} onChange={e => setFields(prev => ({ ...prev, releaseDate: e.target.value }))} />
                </div>
            </form>

        </section>
    )
}