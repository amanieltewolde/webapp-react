import { useEffect } from "react";
import { Link } from "react-router";
import { backendApi } from "../lib/utilities/vars";
import { useState } from "react";
import Loader from "../components/Loader";

export default function SongsPage() {
    const [songs, setSongs] = useState([])

    const [isLoading, setIsLoading] = useState(false)

    useEffect(() => {
        async function getSongs() {
            setIsLoading(true)
            try {

                // Fake delay
                await new Promise(resolve => setTimeout(resolve, 3000));

                const response = await fetch(`${backendApi}songs`);

                if (!response.ok) {
                    throw new Error('Ci dispiace, qualcosa è andato storto nel caricamento dei dati.\nRiprova più tardi')
                }

                const data = await response.json()
                setSongs(data)
            } catch (e) {
                console.log(e.message)
            } finally {
                setIsLoading(false)
            }
        }

        getSongs()
    }, [])


    return (
        <section className="flex-grow-1 bg-dark-subtle d-flex justify-content-center px-3">

            <h2 className="fs-1 flex-grow-1">Catalogo Brani</h2>
            <div id="songs" className={`container rounded bg-black bg-gradient py-3 my-3 ${isLoading ? 'd-flex justify-content-center align-items-center' : ''}`}>
                {isLoading ?
                    <Loader />
                    :
                    <div className="row row-cols-1 row-cols-md-2 g-3">
                        {songs.map(song => (

                            <div key={song.id} className="col">
                                <div className="card text-bg-dark h-100">
                                    <div className="card-body">
                                        <h5 className="card-title">{song.title}</h5>
                                        <p className="card-text">{song.artist}</p>
                                        <span className="badge rounded-pill">{song.genre.name}</span>
                                        <div className="text-end">
                                            <Link to={`/songs/${song.id}`} className="btn btn-outline-secondary">More info</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div >
                }
            </div>
        </section >
    )
}