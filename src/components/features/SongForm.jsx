import { useState } from "react"
import { useNavigate } from "react-router"
import { backendApi } from "../../lib/utilities/vars"
import { useEffect } from "react"
import { useAuth0 } from "@auth0/auth0-react"

export default function SongForm({ updateId }) {
    const navigate = useNavigate()
    const { isLoading, isAuthenticated } = useAuth0()

    const [fields, setFields] = useState({
        title: '',
        artist: '',
        lyrics: '',
        releaseDate: new Date().getFullYear(),
        genreId: 0,
        image: null,
    })

    const [genres, setGenres] = useState([])

    const [actualImage, setActualImage] = useState(null)

    const setCall = {
        url: `${backendApi}songs${updateId ? '/' + updateId : ''}`,
        method: updateId ? 'PATCH' : 'POST',
    }

    // Gestione side effect per fetch(POST o PATCH)
    useEffect(() => {
        async function getGenres() {
            const response = await fetch(`${backendApi}genres`)

            const data = await response.json()

            setGenres(data)

            if (updateId) {
                const response = await fetch(setCall.url)

                const data = await response.json()

                setFields(prev => ({
                    ...prev,
                    title: data.title,
                    artist: data.artist,
                    lyrics: data.lyrics || '',
                    releaseDate: data.releaseDate,
                    genreId: data.genre.id,
                }))
                setActualImage(data.image)
            }
        }

        getGenres()

    }, [setCall.url, updateId])

    // Gestione side effect del redirect di pagina in mancanza di autenticazione
    useEffect(() => {
        if (!isAuthenticated && !isLoading) navigate('/404');
    }, [isAuthenticated, isLoading, navigate])

    async function handleSubmit(e) {
        e.preventDefault()

        const formData = new FormData();

        for (const key in fields) {
            if (!fields[key]) continue;
            formData.append(key, fields[key])
        }

        // return console.log(Object.fromEntries(formData))

        const response = await fetch(setCall.url, {
            method: setCall.method,
            // headers: {
            //     'Content-Type': 'application/json'
            // },
            body: formData,
        })
        const data = await response.json()

        navigate(`/songs/${data.id}`)
    }


    return (
        <form onSubmit={handleSubmit} className="my-3 p-3 rounded-4 text-bg-dark bg-gradient">
            <div className="mb-3 row">
                <div className="col">
                    <label className="form-label" htmlFor="title">Titolo brano</label>
                </div>
                <div className="col-auto">
                    <input className="form-control" type="text" name="" id="title" required value={fields.title} onChange={e => setFields(prev => ({ ...prev, title: e.target.value }))} />
                </div>
            </div>

            <div className="mb-3 row">
                <div className="col">
                    <label className="form-label" htmlFor="artist">Nome Cantante/Band</label>
                </div>
                <div className="col-auto">
                    <input className="form-control" type="text" name="" id="artist" required value={fields.artist} onChange={e => setFields(prev => ({ ...prev, artist: e.target.value }))} />
                </div>
            </div>


            <div className="mb-3 row">
                <div className="col">
                    <label className="form-label" htmlFor="releaseDate">Data uscita brano</label>
                </div>
                <div className="col-auto">
                    <input className="form-control" type="number" min={1900} max={new Date().getFullYear()} name="" id="releaseDate" required value={fields.releaseDate} onChange={e => setFields(prev => ({ ...prev, releaseDate: Number(e.target.value) }))} />
                </div>
            </div>

            <div className="mb-3 row">
                <div className="col">
                    <label htmlFor="genre" className="form-label">
                        Genere
                    </label>
                </div>
                <div className="col-auto">
                    <select className="form-select" name="" id="genre" value={fields.genreId} onChange={e => setFields(prev => ({ ...prev, genreId: Number(e.target.value) }))} required>
                        <option value="">Scegli genere</option>

                        {genres.map(genre => (
                            <option key={genre.id} value={genre.id}>{genre.name}</option>
                        ))}

                    </select>
                </div>
            </div>

            <div className="mb-3 row d-flex align-items-center">
                <div className="col">
                    <label className="form-label" htmlFor="image">Artwork {!updateId && <span className="fw-light">(Opzionale)</span>}</label>
                    {updateId && actualImage && <div className="text-center">
                        <img className="rounded object-fit-cover" width={150} height={150} src={backendApi + actualImage} alt={fields.title} />
                    </div>}
                </div>
                <div className="col-auto">
                    <input className="form-control" type="file" id="image" onChange={e => setFields(prev => ({ ...prev, image: e.target.files[0] }))} />
                </div>
            </div>

            <div className="mb-3">
                <label className="form-label" htmlFor="lyrics">Testo {!updateId && <span className="fw-light">(Opzionale)</span>}</label>

                <textarea rows={5} className="form-control" type="text" name="" id="lyrics" value={fields.lyrics} onChange={e => setFields(prev => ({ ...prev, lyrics: e.target.value }))} ></textarea>
            </div>

            <div className="row py-3">
                <button type="submit" className="col-6 mx-auto btn text-bg-dark border rounded-3 bg-gradient">{updateId ? 'Applica modifiche' : 'Aggiungi Brano'}</button>
            </div>
        </form>
    )
}