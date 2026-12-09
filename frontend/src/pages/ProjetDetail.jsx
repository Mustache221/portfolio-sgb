import { Link, useParams } from "react-router";
import useApi from "../hooks/useApi.js";
import Etat from "../components/Etat.jsx";

export default function ProjetDetail() {
  const { slug } = useParams();
  const { data: projet, loading, error } = useApi(`/projets/${slug}`);
  return <section className="section-wrap page-section"><Link className="text-link" to="/projets">← Retour aux projets</Link><Etat loading={loading} error={error}/>{projet && <article className="project-detail">
    {projet.image && <img className="detail-image" src={projet.image} alt={projet.imageAlt || ""}/>}
    <p className="eyebrow">PROJET · {projet.annee || "MASTER 2 SGB"}</p><h1>{projet.titre}<span className="accent">.</span></h1>
    <p className="detail-lead">{projet.resume}</p>
    {projet.contexte && <><h2>Contexte</h2><p>{projet.contexte}</p></>}
    {projet.objectifs && <><h2>Objectifs</h2><p>{projet.objectifs}</p></>}
    {projet.demarche && <><h2>Démarche</h2><p>{projet.demarche}</p></>}
    {projet.resultat && <><h2>Résultats</h2><p>{projet.resultat}</p></>}
    <div className="tag-list">{(projet.technos||[]).map(t=><span className="tag" key={t}>{t}</span>)}</div>
  </article>}</section>;
}
