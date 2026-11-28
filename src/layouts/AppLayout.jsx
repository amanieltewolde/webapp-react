import { Outlet } from "react-router";

export default function AppLayout() {
    return (
        <div className="d-flex flex-column min-vh-100">
            <header>This is header</header>
            <main className="flex-grow-1">
                <Outlet />
            </main>
            <footer>This is footer</footer>
        </div>
    )
}