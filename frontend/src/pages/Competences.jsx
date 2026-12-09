import useApi from "../hooks/useApi.js";
import Etat from "../components/Etat.jsx";

export default function Competences() {
  const {data: groupes,loading,error}=useApi("/competences");
  return <section className="section-wrap page-section"><p className="eyebrow">SAVOIR-FAIRE</p><h1>Compétences<span className="accent">.</span></h1><Etat loading={loading} error={error}/>{groupes && <div className="skills-grid">{groupes.map(g=><article className="skill-card" key={g.groupe}><h2>{g.groupe}</h2>{(g.items||[]).map(i=><div className="skill-row" key={i.nom}><span>{i.nom}</span><span className="skill-level">{["","Notions","Autonome","Avancé"][i.niveau]||""}</span></div>)}</article>)}</div>}</section>;
}
