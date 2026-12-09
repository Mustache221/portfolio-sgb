import { Link } from "react-router";

export default function ProjetCard({ projet }) {
  return (
    <article className="project-card">
      {projet.image && <img src={projet.image} alt={projet.imageAlt || ""} loading="lazy" />}
      <div className="project-card-top"><span>PROJET SGB</span><span>{projet.annee || "Master 2"}</span></div>
      <h2>{projet.titre}</h2>
      <p>{projet.resume}</p>
      <div className="tag-list">{(projet.tags || []).map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
      <p className="technologies">{(projet.technos || []).join(" · ")}</p>
      <Link className="text-link" to={`/projets/${projet.slug}`}>Voir le projet ↗</Link>
    </article>
  );
}
