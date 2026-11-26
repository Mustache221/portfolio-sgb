import { useState } from "react";
import useApi from "../hooks/useApi";
import Etat from "../components/Etat";
import BarreRecherche from "../components/BarreRecherche";
import FiltreTags from "../components/FiltreTags";

// Texte d'un projet dans lequel on cherche, en minuscules
const texteDe = (p) =>
  [p.titre, p.resume, ...p.tags, ...p.technos].join(" ").toLowerCase();

export default function Projets() {
  const { data: projets, loading, error } = useApi("/api/projets");
  const [tagActif, setTagActif] = useState("Tous");
  const [recherche, setRecherche] = useState("");

  if (!projets) return <Etat loading={loading} error={error} />;

  // Liste des tags disponibles (adapte si tu l'as déjà ailleurs)
  const tags = ["Tous", ...new Set(projets.flatMap((p) => p.tags))];

  const mot = recherche.trim().toLowerCase();
  const visibles = projets
    .filter((p) => tagActif === "Tous" || p.tags.includes(tagActif))
    .filter((p) => texteDe(p).includes(mot));

  return (
    <section>
      <BarreRecherche valeur={recherche} onChange={setRecherche} />
      <FiltreTags tags={tags} actif={tagActif} onChange={setTagActif} />
      {visibles.length === 0 && <p>Aucun projet ne correspond.</p>}
      {/* Remplace par ton composant de carte projet */}
      {visibles.map((p) => (
        <article key={p.id}>
          <h3>{p.titre}</h3>
          <p>{p.resume}</p>
        </article>
      ))}
    </section>
  );
}   
