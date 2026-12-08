import { useAuth0 } from "@auth0/auth0-react"

export default function LoginPage() {
    const { loginWithRedirect } = useAuth0()
    return (
        <section className="text-center py-3">
            <h1>Login</h1>
            <p>Premendo il bottone verrai <br /> reindirizzato alla pagina di <br /> autenticazione  per accedere al sito</p>
            <button onClick={loginWithRedirect} className="btn text-bg-dark">Accedi</button>
        </section>
    )
}