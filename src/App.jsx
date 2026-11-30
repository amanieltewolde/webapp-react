import { BrowserRouter, Route, Routes } from "react-router"
import HomePage from "./pages/HomePage"
import AboutPage from "./pages/AboutPage"
import SongsPage from "./pages/SongsPage"
import AppLayout from "./layouts/AppLayout"
import NotFound from "./pages/NotFound"
import DetailSongPage from "./pages/DetailSongPage"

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
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
