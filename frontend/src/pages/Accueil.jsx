import { Link } from "react-router";
import useApi from "../hooks/useApi.js";
import Etat from "../components/Etat.jsx";
import ProjetCard from "../components/ProjetCard.jsx";

export default function Accueil() {
  const profil = useApi("/profil");
  const projets = useApi("/projets");
  if (!profil.data) return <Etat loading={profil.loading} error={profil.error} />;
  return <>
    <section className="hero section-wrap">
      <p className="eyebrow">PORTFOLIO · SMART & GREEN BUILDING</p>
      <p className="hero-kicker">Bonjour, je suis</p>
      <h1>{profil.data.nom}<span className="accent">.</span></h1>
      <h2>{profil.data.titre}</h2>
      <p className="hero-copy">{profil.data.accroche}</p>
      <div className="hero-actions"><Link className="button button-primary" to="/projets">Découvrir mes projets ↗</Link><Link className="button button-secondary" to="/a-propos">Mon parcours</Link></div>
      <p className="hero-note">Concevoir des bâtiments plus intelligents, performants et durables.</p>
    </section>
    <section className="section-wrap">
      <div className="section-heading"><div><p className="eyebrow">RÉALISATIONS</p><h2>Projets sélectionnés<span className="accent">.</span></h2></div><Link className="text-link" to="/projets">Tous les projets ↗</Link></div>
      {!projets.data ? <Etat loading={projets.loading} error={projets.error}/> : projets.data.length ? <div className="project-grid">{projets.data.slice(0,3).map((p)=><ProjetCard key={p.slug} projet={p}/>)}</div> : <div className="empty-projects"><h3>Projets du Master 2 SGB</h3><p>Les fiches de projets seront présentées ici avec leur contexte, leurs objectifs, les technologies utilisées et les résultats obtenus.</p></div>}
    </section>
  </>;
}
