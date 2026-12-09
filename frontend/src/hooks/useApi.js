import { useEffect, useState } from "react";
import { demanderApi } from "../api.js";

export default function useApi(chemin) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let actif = true;
    setLoading(true);
    demanderApi(chemin)
      .then((resultat) => { if (actif) setData(resultat); })
      .catch((erreur) => { if (actif) setError(erreur.message); })
      .finally(() => { if (actif) setLoading(false); });
    return () => { actif = false; };
  }, [chemin]);

  return { data, loading, error };
}
