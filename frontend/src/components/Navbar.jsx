import { Link, NavLink } from "react-router";

export default function Navbar({ nom, theme, basculer }) {
  return (
    <header className="navbar">
      <Link className="brand" to="/">BM<span>.</span></Link>
      <nav aria-label="Navigation principale">
        <NavLink to="/">Accueil</NavLink>
        <NavLink to="/projets">Projets</NavLink>
        <NavLink to="/competences">Compétences</NavLink>
        <NavLink to="/a-propos">À propos</NavLink>
      </nav>
      <button className="theme-toggle" onClick={basculer} aria-label="Changer le thème">
        {theme === "sombre" ? "☀ Clair" : "☾ Sombre"}
      </button>
    </header>
  );
}
