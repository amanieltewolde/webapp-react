import { useEffect } from "react"
import { useState } from "react"
import { backendApi } from "../lib/utilities/vars"
import { useNavigate } from "react-router"

export default function NewSongPage() {
    const navigate = useNavigate()

    const [fields, setFields] = useState({
        title: '',
        artist: '',
        lyrics: '',
        releaseDate: new Date().getFullYear(),
        genreId: 0,
    })

    const [genres, setGenres] = useState([])

    useEffect(() => {

        async function getGenres() {
            const response = await fetch(`${backendApi}genres`)

            const data = await response.json()

            setGenres(data)
        }

        getGenres()

    }, [])

    async function handleSubmit(e) {
        e.preventDefault()

        const response = await fetch(`${backendApi}songs`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(fields)
        })
        const data = await response.json()

        navigate(`/songs/${data.id}`)
    }

    return (
        <section className="flex-grow-1 bg-primary bg-opacity-75 bg-gradient p-3 d-flex flex-column align-items-center">
            <h2 className="fs-1 fw-bold">Aggiungi brani al catalogo</h2>
            <form onSubmit={handleSubmit} className="my-3 p-3 rounded-4 text-bg-dark bg-gradient">
                <div className="mb-3 row">
                    <div className="col">
                        <label className="form-label" htmlFor="title">titolo del brano</label>
                    </div>
                    <div className="col-auto">
                        <input className="form-control" type="text" name="" id="title" required value={fields.title} onChange={e => setFields(prev => ({ ...prev, title: e.target.value }))} />
                    </div>
                </div>

                <div className="mb-3 row">
                    <div className="col">
                        <label className="form-label" htmlFor="artist">Nome artista</label>
                    </div>
                    <div className="col-auto">
                        <input className="form-control" type="text" name="" id="artist" required value={fields.artist} onChange={e => setFields(prev => ({ ...prev, artist: e.target.value }))} />
                    </div>
                </div>


                <div className="mb-3 row">
                    <div className="col">
                        <label className="form-label" htmlFor="releaseDate">Anno uscita brano</label>
                    </div>
                    <div className="col-auto">
                        <input className="form-control" type="number" min={1900} max={new Date().getFullYear()} name="" id="releaseDate" required value={fields.releaseDate} onChange={e => setFields(prev => ({ ...prev, releaseDate: Number(e.target.value) }))} />
                    </div>
                </div>

                <div className="mb-3 row">
                    <div className="col">
                        <label htmlFor="genre">
                            Genere
                        </label>
                    </div>
                    <div className="col-auto">
                        <select className="form-select" name="" id="genre" value={fields.genreId} onChange={e => setFields(prev => ({ ...prev, genreId: Number(e.target.value) }))} required>
                            <option value="">scegli il genere</option>

                            {genres.map(genre => (
                                <option key={genre.id} value={genre.id}>{genre.name}</option>
                            ))}

                        </select>
                    </div>
                </div>

                <div className="mb-3 row">
                    <div className="col">
                        <label className="form-label" htmlFor="lyrics">testo del brano</label>
                    </div>
                    <div className="col-auto">
                        <textarea className="form-control" type="text" name="" id="lyrics" value={fields.lyrics} onChange={e => setFields(prev => ({ ...prev, lyrics: e.target.value }))} ></textarea>
                    </div>
                </div>

                <div className="d-grid col-6 mx-auto mt-5">
                    <button className="btn text-bg-dark border rounded-3 bg-gradient">Aggiungi Brano</button>
                </div>
            </form>
        </section>
    )
}