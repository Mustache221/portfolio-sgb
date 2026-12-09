const BASE_URL = import.meta.env.VITE_API_URL || "/api";

export async function demanderApi(chemin) {
  const url = chemin.startsWith("http") ? chemin : `${BASE_URL}${chemin}`;
  const reponse = await fetch(url);
  if (!reponse.ok) {
    const erreur = await reponse.json().catch(() => ({}));
    throw new Error(erreur.erreur || `Erreur HTTP ${reponse.status}`);
  }
  return reponse.json();
}
