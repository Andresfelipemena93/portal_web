import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Noticias from "../pages/Noticias";
import Torneos from "../pages/Torneos";
import TournamentDetail from "../pages/tournaments/TournamentDetail";
export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
  path="/torneos/:slug"
  element={<TournamentDetail />}
/>
        <Route path="/" element={<Home />} />
        <Route path="/noticias" element={<Noticias />} />
        <Route path="/torneos" element={<Torneos />} />
      </Routes>
    </BrowserRouter>
  );
}