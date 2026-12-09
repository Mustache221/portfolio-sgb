import { useMemo, useState } from "react";
import data from "./data/portfolio.json";

export default function App() {
  const { profil, projets, competences } = data;
  const [recherche, setRecherche] = useState("");
  const [theme, setTheme] = useState("dark");

  const projetsFiltres = useMemo(() => {
    const mot = recherche.trim().toLocaleLowerCase("fr");
    if (!mot) return projets;
    return projets.filter((projet) =>
      [projet.titre, projet.resume, ...(projet.tags ?? []), ...(projet.technos ?? [])]
        .join(" ")
        .toLocaleLowerCase("fr")
        .includes(mot)
    );
  }, [projets, recherche]);

  return (
    <div className="site-shell" data-theme={theme}>
      <header className="navbar">
        <a className="brand" href="#accueil" aria-label="Retour à l'accueil">BM<span>.</span></a>
        <nav aria-label="Navigation principale">
          <a href="#projets">Projets</a>
          <a href="#competences">Compétences</a>
          <a href="#parcours">Parcours</a>
          <a href="#contact">Contact</a>
        </nav>
        <button className="theme-toggle" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label="Changer le thème">
          {theme === "dark" ? "☀︎ Clair" : "☾ Sombre"}
        </button>
      </header>

      <main>
        <section className="hero section-wrap" id="accueil">
          <div className="eyebrow"><span className="status-dot" /> PORTFOLIO · SMART & GREEN BUILDING</div>
          <p className="hero-kicker">Bonjour, je suis</p>
          <h1>{profil.nom}<span className="accent">.</span></h1>
          <h2>{profil.titre}</h2>
          <p className="hero-copy">{profil.accroche}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projets">Découvrir mes projets <span>↗</span></a>
            <a className="button button-secondary" href="#contact">Me contacter</a>
          </div>
          <div className="hero-note"><span>01</span> Construire des bâtiments plus intelligents, sobres et durables.</div>
        </section>

        <section className="section-wrap" id="projets">
          <div className="section-heading">
            <div><p className="eyebrow">CE QUE JE RÉALISE</p><h2>Projets sélectionnés<span className="accent">.</span></h2></div>
            <span className="section-index">01 / 03</span>
          </div>
          <label className="search-label" htmlFor="project-search">Rechercher un projet</label>
          <input id="project-search" className="search-input" value={recherche} onChange={(event) => setRecherche(event.target.value)} placeholder="Titre, technologie, domaine…" />
          {projetsFiltres.length ? (
            <div className="project-grid">
              {projetsFiltres.map((projet) => (
                <article className="project-card" key={projet.slug}>
                  <div className="project-card-top"><span>PROJET SGB</span><span>{projet.annee}</span></div>
                  <h3>{projet.titre}</h3>
                  <p>{projet.resume}</p>
                  <div className="tag-list">{(projet.tags ?? []).map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div>
                  <p className="technologies">{(projet.technos ?? []).join(" · ")}</p>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-projects">
              <span className="empty-number">À COMPLÉTER</span>
              <h3>Les projets de mon Master 2 SGB</h3>
              <p>Cette rubrique accueillera les réalisations menées pendant le master : contexte, objectifs, démarche, technologies utilisées et résultats.</p>
              <p className="empty-hint">Les fiches seront ajoutées dès que les intitulés et descriptions des projets seront renseignés.</p>
            </div>
          )}
        </section>

        <section className="section-wrap" id="competences">
          <div className="section-heading"><div><p className="eyebrow">SAVOIR-FAIRE</p><h2>Compétences<span className="accent">.</span></h2></div><span className="section-index">02 / 03</span></div>
          <div className="skills-grid">
            {competences.map((groupe) => (
              <article className="skill-card" key={groupe.groupe}>
                <h3>{groupe.groupe}</h3>
                {(groupe.items ?? []).map((item) => <div className="skill-row" key={item.nom}><span>{item.nom}</span><span className="skill-level">{["Notions", "Autonome", "Avancé"][Math.max(1, Math.min(3, item.niveau)) - 1]}</span></div>)}
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap journey" id="parcours">
          <div className="section-heading"><div><p className="eyebrow">MON CHEMINEMENT</p><h2>Parcours<span className="accent">.</span></h2></div><span className="section-index">03 / 03</span></div>
          <div className="journey-card"><span className="journey-line" /><div><p className="eyebrow">FORMATION ACTUELLE</p><h3>{profil.titre}</h3><p>{profil.disponibilite}</p></div></div>
        </section>

        <section className="contact section-wrap" id="contact">
          <p className="eyebrow">ÉCHANGEONS</p><h2>Un projet en tête ?<br /><span className="accent">Parlons-en.</span></h2>
          <a className="button button-primary" href={profil.github} target="_blank" rel="noreferrer">Voir mon GitHub <span>↗</span></a>
        </section>
      </main>
      <footer className="footer"><a className="brand" href="#accueil">BM<span>.</span></a><p>© {new Date().getFullYear()} {profil.nom} · Portfolio Master 2 SGB</p><a href="#accueil">Retour en haut ↑</a></footer>
    </div>
  );
}
