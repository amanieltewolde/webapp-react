import { Link } from "react-router";

export default function SongsPage() {
    return (
        <section className="flex-grow-1 bg-dark-subtle d-flex justify-content-center px-3">
            <h2 className="fs-1 flex-grow-1">Catalogo Brani</h2>
            <div className="container rounded bg-black bg-gradient py-3 my-3">
                <div className="row row-cols-1 row-cols-md-2 g-3">
                    <div className="col">
                        <div className="card text-bg-dark h-100">
                            <div className="card-body">
                                <h5 className="card-title">Song Title</h5>
                                <p className="card-text">Artist name</p>
                                <span className="badge rounded-pill">Genre</span>
                                <div className="text-end">
                                    <Link to="#" className="btn btn-outline-secondary">More info</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div >
            </div>
        </section >
    )
}