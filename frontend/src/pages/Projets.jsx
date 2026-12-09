import { useMemo, useState } from "react";
import useApi from "../hooks/useApi.js";
import Etat from "../components/Etat.jsx";
import ProjetCard from "../components/ProjetCard.jsx";

export default function Projets() {
  const { data: projets, loading, error } = useApi("/projets");
  const [recherche, setRecherche] = useState("");
  const [tagActif, setTagActif] = useState("Tous");
  const tags = useMemo(() => ["Tous", ...new Set((projets || []).flatMap((p) => p.tags || []))], [projets]);
  const visibles = useMemo(() => (projets || []).filter((p) => {
    const texte = [p.titre, p.resume, ...(p.tags || []), ...(p.technos || [])].join(" ").toLocaleLowerCase("fr");
    return (tagActif === "Tous" || (p.tags || []).includes(tagActif)) && texte.includes(recherche.trim().toLocaleLowerCase("fr"));
  }), [projets, recherche, tagActif]);

  return <section className="section-wrap page-section">
    <p className="eyebrow">MES RÉALISATIONS</p><h1>Projets<span className="accent">.</span></h1>
    <label className="search-label" htmlFor="recherche-projet">Rechercher par titre, thème ou technologie</label>
    <input id="recherche-projet" className="search-input" value={recherche} onChange={(e)=>setRecherche(e.target.value)} placeholder="Ex. GTB, énergie, IoT…" />
    <div className="filters" aria-label="Filtrer par thème">{tags.map((tag)=><button key={tag} className={tagActif===tag?"filter active":"filter"} onClick={()=>setTagActif(tag)}>{tag}</button>)}</div>
    <Etat loading={loading} error={error}/>
    {projets && <><p className="result-count">{visibles.length} projet(s)</p>{visibles.length ? <div className="project-grid">{visibles.map((p)=><ProjetCard key={p.slug} projet={p}/>)}</div> : <div className="empty-projects"><h2>Aucun projet correspondant</h2><p>Les projets du Master seront ajoutés à cette rubrique.</p></div>}</>}
  </section>;
}
