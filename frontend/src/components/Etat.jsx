export default function Etat({ loading, error }) {
  if (loading) return <p className="etat">Chargement…</p>;
  if (error) return <p className="etat erreur">Les données ne sont pas disponibles : {error}</p>;
  return null;
}
