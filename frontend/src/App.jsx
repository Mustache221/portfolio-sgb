import { Route, Routes } from "react-router";
import { useState } from "react";
import Navbar from "./components/Navbar.jsx";
import useTheme from "./hooks/useTheme.js";
import Accueil from "./pages/Accueil.jsx";
import Projets from "./pages/Projets.jsx";
import ProjetDetail from "./pages/ProjetDetail.jsx";
import Competences from "./pages/Competences.jsx";
import APropos from "./pages/APropos.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  const { theme, basculer } = useTheme();
  const [nom] = useState("Badiane Moustapha");
  return <div className="site-shell">
    <Navbar nom={nom} theme={theme} basculer={basculer}/>
    <main>
      <Routes>
        <Route path="/" element={<Accueil/>}/>
        <Route path="/projets" element={<Projets/>}/>
        <Route path="/projets/:slug" element={<ProjetDetail/>}/>
        <Route path="/competences" element={<Competences/>}/>
        <Route path="/a-propos" element={<APropos/>}/>
        <Route path="*" element={<NotFound/>}/>
      </Routes>
    </main>
    <footer className="footer"><a className="brand" href="/">BM<span>.</span></a><p>© {new Date().getFullYear()} Badiane Moustapha · Portfolio Master 2 SGB</p><a href="#top">Retour en haut ↑</a></footer>
  </div>;
}
