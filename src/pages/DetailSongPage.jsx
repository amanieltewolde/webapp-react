import { ArrowUp } from "lucide-react";
import { EighthNotes } from "lucide-react";
import { ArrowDown } from "lucide-react";
import { useEffect } from "react";
import { useState } from "react";
import { backendApi } from "../lib/utilities/vars";
import { useParams } from "react-router";

export default function DetailSongPage() {
    const { id } = useParams()

    const [isLyricsVisible, setIsLyricsVisible] = useState(false)

    const handleIsLyricsVisible = () => {
        setIsLyricsVisible(!isLyricsVisible)
    }

    useEffect(() => {
        async function getDetailSong() {
            const response = await fetch(`${backendApi}songs/${id}`);

            const data = await response.json();
            console.log(data)
        }

        getDetailSong()
    }, [id])

    return (
        <section className="flex-grow-1 bg-success">
            <div className="container  border my-3 rounded-4 shadow-sm">
                <div className="card-body">
                    <div className="my-2 p-3 d-flex align-items-center gap-5">
                        <EighthNotes size={200} />
                        <div className="flex-grow-1">
                            <span className="fw-bold">Brano</span>
                            <h3 className="card-title fw-bold display-1">titolo brano</h3>
                            <p>anno uscita</p>
                            <p className="text-end">Genere</p>
                        </div>
                    </div>
                </div>
            </div>
            <div className="d-flex">
                <div className="d-flex flex-column align-items-center w-50 m-2">
                    <button onClick={handleIsLyricsVisible} className="align-self-start btn fw-bold">Lyrics {isLyricsVisible ? <ArrowUp size={15} /> : <ArrowDown size={15} />}</button>
                    {isLyricsVisible && <p className="card-text w-50">TESTO BRANO: Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sunt, reprehenderit beatae. Dignissimos neque vero, earum fuga tempore maxime, facilis a dolorem maiores nulla adipisci! Praesentium at accusantium magni nisi doloribus.</p>}
                </div>
                <div className="d-flex flex-column">
                    <div>
                        <span className="fw-bold">Artista</span>
                        <p>Nome artista</p>
                    </div>
                    <div></div>
                </div>
            </div>
        </section>
    )
}