import useApi from "../hooks/useApi.js";
import Etat from "../components/Etat.jsx";

export default function APropos() {
  const profil = useApi("/profil");
  const parcours = useApi("/parcours");

  return (
    <section className="section-wrap page-section">
      <p className="eyebrow">QUI SUIS-JE ?</p>
      <h1>À propos<span className="accent">.</span></h1>
      <Etat loading={profil.loading || parcours.loading} error={profil.error || parcours.error} />
      {profil.data && (
        <>
          <p className="hero-copy">{profil.data.apropos}</p>
          <div className="contact-details">
            <h2>Me contacter</h2>
            <p><a href={`mailto:${profil.data.email}`}>{profil.data.email}</a></p>
            <p><a href={`tel:${profil.data.telephone.replaceAll(" ", "")}`}>{profil.data.telephone}</a></p>
            <p>{profil.data.localisation}</p>
            <p><a href={profil.data.github} target="_blank" rel="noreferrer">GitHub ↗</a></p>
          </div>
        </>
      )}
      {parcours.data && (
        <div className="timeline">
          {parcours.data.map((etape, i) => (
            <article className="timeline-item" key={i}>
              <span>{etape.date}</span>
              <div>
                <h2>{etape.titre}</h2>
                <p>{etape.etablissement}</p>
                <p>{etape.description}</p>
              </div>
            </article>
          ))}
        </div>
      )}
      {profil.data?.cv && (
        <a className="button button-primary" href={profil.data.cv} download>
          Télécharger mon CV ↓
        </a>
      )}
    </section>
  );
}
