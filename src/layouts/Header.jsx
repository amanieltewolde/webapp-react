import { House } from "lucide-react";
import { EighthNote } from "lucide-react";
import { Link, NavLink } from "react-router";
import { pagesRoutes } from "../lib/utilities/vars";

export default function Header() {
    return (
        <header className="bg-black">
            <div className="p-2 d-flex justify-content-between align-items-center">
                <div>
                    <Link to='/' ><EighthNote className="text-bg-dark rounded rounded-5 p-1" size={30} /></Link>
                    <Link to='/' ><House className="btn btn-outline-light rounded rounded-5 p-2" size={40} /></Link>
                </div>
                <div className="d-flex gap-3">
                    {pagesRoutes.map(page => <NavLink className={({ isActive }) => `btn ${isActive ? 'text-light fw-bold' : ''}`} key={page.path} to={page.path}>{page.label}</NavLink>)}
                </div>

            </div>
        </header>
    )
}