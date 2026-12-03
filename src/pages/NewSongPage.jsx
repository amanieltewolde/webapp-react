import SongForm from "../components/features/SongForm"

export default function NewSongPage() {

    return (
        <section className="flex-grow-1 bg-primary bg-opacity-75 bg-gradient p-3 d-flex flex-column align-items-center">
            <h2 className="fs-1 fw-bold">Aggiungi brani al catalogo</h2>
            <SongForm />
        </section>
    )
}