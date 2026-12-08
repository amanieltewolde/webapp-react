import { House } from "lucide-react";
import { EighthNote } from "lucide-react";
import { Link, NavLink } from "react-router";
import { pagesRoutes } from "../lib/utilities/vars";
import AdminAvatar from "../components/AdminAvatar";
import { useAuth0 } from "@auth0/auth0-react";
import { toast } from "react-toastify";
import { Slide } from "react-toastify";
import { useEffect } from "react";

export default function Header() {
    const { isAuthenticated, logout, isLoading } = useAuth0()

    // Gestione side effect del toast con localstorage(toast solo dopo login)
    useEffect(() => {
        if (!isLoading) {
            if (isAuthenticated) {
                if (!localStorage.getItem('WelcomeToast')) {
                    localStorage.setItem('WelcomeToast', 'true');

                    toast.info('Bentornato', {
                        toastId: 'Welcome Toast',
                        position: "bottom-left",
                        transition: Slide,
                    })
                }
            } else {
                localStorage.removeItem('WelcomeToast')
            }
        }
    }, [isLoading, isAuthenticated])

    // evento Log out
    const handleLogOut = () => {

        // conferma per la disconnessione
        const logOutConfirmed = confirm('Stai per disconnetterti.\n Vuoi procedere?')

        if (!logOutConfirmed) return;

        localStorage.removeItem('WelcomeToast');

        // hook Auth0(chiusura sessione application e server autenticazione auth0)
        logout();
    }

    return (
        <header className="bg-black p-2 d-flex justify-content-between">
            <div className="d-flex gap-2 align-items-center">
                <Link to='/' ><EighthNote className="text-bg-dark rounded rounded-5 p-1" size={30} /></Link>
                <Link to='/' ><House className="btn btn-outline-light rounded rounded-5 p-2" size={40} /></Link>
                {isAuthenticated && <AdminAvatar />}
            </div>
            <div className="d-flex gap-3">
                {pagesRoutes.map(page => (page.isPublic || isAuthenticated) &&
                    <NavLink className={({ isActive }) => `btn ${isActive ? 'text-light fw-bold' : ''}`} key={page.path} to={page.path}>{page.label}</NavLink>)}
                {isAuthenticated && <button onClick={handleLogOut} className="btn text-bg-light fw-bold">Log out</button>}
            </div>
        </header>
    )
}