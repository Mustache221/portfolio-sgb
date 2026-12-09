import useApi from "../hooks/useApi.js";
import Etat from "../components/Etat.jsx";

export default function Competences() {
  const { data: groupes, loading, error } = useApi("/competences");
  return (
    <section className="section-wrap page-section">
      <p className="eyebrow">SAVOIR-FAIRE</p>
      <h1>Compétences<span className="accent">.</span></h1>
      <Etat loading={loading} error={error} />
      {groupes && (
        <div className="skills-grid">
          {groupes.map((groupe) => (
            <article className="skill-card" key={groupe.groupe}>
              <h2>{groupe.groupe}</h2>
              {(groupe.items || []).map((competence) => (
                <div className="skill-row" key={competence}>
                  <span>{competence}</span>
                </div>
              ))}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
