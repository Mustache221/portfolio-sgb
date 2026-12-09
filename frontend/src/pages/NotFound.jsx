import { Link } from "react-router";
export default function NotFound() {
  return <section className="section-wrap page-section"><p className="eyebrow">ERREUR 404</p><h1>Page introuvable<span className="accent">.</span></h1><Link className="button button-primary" to="/">Retour à l'accueil</Link></section>;
}
