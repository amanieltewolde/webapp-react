import { EighthNote } from "lucide-react";
import { Link } from "react-router";
import { pagesRoutes } from "../lib/utilities/vars";

export default function NotFound() {
    return (
        <section className="bg-dark flex-grow-1 d-flex flex-column justify-content-center align-items-center gap-3">
            <div>    <Link to={pagesRoutes[0].path}><EighthNote className="text-bg-light rounded rounded-5 p-1" size={30} /></Link></div>
            <h2 className="fs-1 text-light">Pagina non trovata</h2>
            <Link className="btn btn-outline-light" to={pagesRoutes[0].path}>{pagesRoutes[0].label}</Link>
        </section>
    )
}