import { useParams } from "react-router";
import SongForm from "../components/features/SongForm";

export default function UpdateSongPage() {
    const { id } = useParams()
    return (
        <section className="flex-grow-1 bg-warning bg-opacity-75 bg-gradient p-3 d-flex flex-column align-items-center">
            <h2 className="fs-1 fw-bold">Modifica Brano {id}</h2>
            <SongForm updateId={id} />

        </section>

    )
}