import { BrowserRouter, Route, Routes } from "react-router"
import HomePage from "./pages/HomePage"
import AboutPage from "./pages/AboutPage"
import SongsPage from "./pages/SongsPage"
import AppLayout from "./layouts/AppLayout"
import NotFound from "./pages/NotFound"
import DetailSongPage from "./pages/DetailSongPage"
import NewSongPage from "./pages/NewSongPage"
import UpdateSongPage from "./pages/UpdateSongPage"
import LoginPage from "./pages/LoginPage"

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/songs" element={<SongsPage />} />
            <Route path="/songs/:id" element={<DetailSongPage />} />
            <Route path="/new-song" element={<NewSongPage />} />
            <Route path="/update-song/:id" element={<UpdateSongPage />} />
            <Route path="/login-dev" element={<LoginPage />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
