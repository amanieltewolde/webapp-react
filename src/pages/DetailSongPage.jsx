import { ArrowUp } from "lucide-react";
import { EighthNotes } from "lucide-react";
import { ArrowDown } from "lucide-react";
import { useEffect } from "react";
import { useState } from "react";
import { backendApi } from "../lib/utilities/vars";
import { Link, useNavigate, useParams } from "react-router";
import Loader from "../components/Loader";
import DeleteSong from "../components/features/DeleteSong";
import { Edit } from "lucide-react";

export default function DetailSongPage() {
    const { id } = useParams()
    const navigate = useNavigate()

    const [isLoading, setIsLoading] = useState(false)

    const [song, setSong] = useState({
        title: '',
        artist: '',
        lyrics: '',
        releaseDate: 0,
        genre: {
            name: '',
        },
        image: null,
    })

    const [isLyricsVisible, setIsLyricsVisible] = useState(false)

    const handleIsLyricsVisible = () => {
        setIsLyricsVisible(!isLyricsVisible)
    }

    useEffect(() => {
        async function getDetailSong() {
            setIsLoading(true)
            try {

                // Fake delay
                // await new Promise(resolve => setTimeout(resolve, 3000));

                const response = await fetch(`${backendApi}songs/${id}`);
                if (!response.ok) {
                    if (response.status === 400 || response.status === 404) {
                        navigate('/songs');
                        return
                    } else {
                        throw new Error('Ci dispiace, qualcosa è andato storto nel caricamento dei dati.\nRiprova più tardi')
                    }
                }
                const data = await response.json();
                setSong(data)
            } catch (e) {
                console.log(e.message)
            } finally {
                setIsLoading(false)
            }
        }

        getDetailSong()
    }, [id, navigate])

    return (
        <section className='flex-grow-1 bg-success bg-opacity-75 bg-gradient d-flex flex-column  align-items-center justify-content-center'>
            {isLoading ?
                <Loader />
                :
                <>
                    <div className="container card border my-3 rounded-4 text-bg-dark bg-gradient">
                        <div className="my-2 p-3 d-flex align-items-center gap-5">
                            {song.image ?
                                <div className="col">
                                    <div className="ratio ratio-1x1">
                                        <img className="img-fluid rounded object-fit-cover" src={backendApi + song.image} alt={song.title} />
                                    </div>
                                </div>
                                :
                                (<EighthNotes size={200} />)}
                            <div className="card-body flex-grow-1">
                                <span className="fw-bold">Brano</span>
                                <h3 className="card-title fw-bold display-1">{song.title}</h3>
                                <p>{song.releaseDate}</p>
                                <p className="card-text text-end">{song.genre.name}</p>
                            </div>
                        </div>
                        <div className="d-flex">
                            <div className="d-flex flex-column align-items-center w-50 m-2">
                                <span onClick={handleIsLyricsVisible} className="align-self-start fw-bold">Lyrics {isLyricsVisible ? <ArrowUp size={15} /> : <ArrowDown size={15} />}</span>
                                {isLyricsVisible && <p className="card-text w-50">{song.lyrics}</p>}
                            </div>
                            <div className="d-flex flex-column">
                                <div>
                                    <span className="fw-bold">Artista</span>
                                    <p>{song.artist}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="d-flex gap-2 mb-3">
                        <Link to={`/update-song/${id}`} className="btn border text-bg-primary bg-gradient">Modifica <Edit /></Link>
                        <DeleteSong id={id}
                            navigate={navigate} />
                    </div>
                </>
            }
        </section>
    )
}