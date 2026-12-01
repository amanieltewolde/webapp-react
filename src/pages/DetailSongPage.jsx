import { ArrowUp } from "lucide-react";
import { EighthNotes } from "lucide-react";
import { ArrowDown } from "lucide-react";
import { useEffect } from "react";
import { useState } from "react";
import { backendApi } from "../lib/utilities/vars";
import { useNavigate, useParams } from "react-router";

export default function DetailSongPage() {
    const { id } = useParams()
    const navigate = useNavigate()

    const [song, setSong] = useState({
        title: '',
        artist: '',
        lyrics: '',
        releaseDate: 0,
        genre: {
            name: '',
        },
    })

    const [isLyricsVisible, setIsLyricsVisible] = useState(false)

    const handleIsLyricsVisible = () => {
        setIsLyricsVisible(!isLyricsVisible)
    }

    useEffect(() => {
        async function getDetailSong() {
            try {
                const response = await fetch(`${backendApi}songs/${id}`);
                if (!response.ok) {
                    if (response.status === 400 || response.status === 404) {
                        navigate('/songs');
                    } else {
                        throw new Error('Ci dispiace, qualcosa è andato storto nel caricamento dei dati.\nRiprova più tardi')
                    }
                }
                const data = await response.json();
                setSong(data)
            } catch (e) {
                console.log(e.message)
            }
        }

        getDetailSong()
    }, [id, navigate])

    return (
        <section className="flex-grow-1 bg-success">
            <div className="container  border my-3 rounded-4 shadow-sm">
                <div className="card-body">
                    <div className="my-2 p-3 d-flex align-items-center gap-5">
                        <EighthNotes size={200} />
                        <div className="flex-grow-1">
                            <span className="fw-bold">Brano</span>
                            <h3 className="card-title fw-bold display-1">{song.title}</h3>
                            <p>{song.releaseDate}</p>
                            <p className="text-end">{song.genre.name}</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="d-flex">
                <div className="d-flex flex-column align-items-center w-50 m-2">
                    <button onClick={handleIsLyricsVisible} className="align-self-start btn fw-bold">Lyrics {isLyricsVisible ? <ArrowUp size={15} /> : <ArrowDown size={15} />}</button>
                    {isLyricsVisible && <p className="card-text w-50">{song.lyrics}</p>}
                </div>
                <div className="d-flex flex-column">
                    <div>
                        <span className="fw-bold">Artista</span>
                        <p>{song.artist}</p>
                    </div>
                    <div></div>
                </div>
            </div>
        </section>
    )
}