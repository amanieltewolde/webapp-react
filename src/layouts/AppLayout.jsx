import { Outlet } from "react-router";
import Header from "./Header";
import { ToastContainer } from "react-toastify";

export default function AppLayout() {
    return (
        <div className="d-flex flex-column min-vh-100">
            <Header />
            <main className="flex-grow-1 d-flex flex-column">
                <Outlet />
            </main>
            <ToastContainer
                position="top-right"
                autoClose={3000}
                theme="dark"
            />
            <footer>This is footer</footer>
        </div>
    )
}