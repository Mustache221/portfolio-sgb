import { Router } from "express";
import { lireDonnees } from "../lib/donnees.js";

const router = Router();

async function repondre(fichier, res) {
  try {
    res.json(await lireDonnees(fichier));
  } catch (erreur) {
    console.error(erreur);
    res.status(500).json({ erreur: "Impossible de lire les données du portfolio" });
  }
}

router.get("/profil", (_req, res) => repondre("profil.json", res));
router.get("/projets", (_req, res) => repondre("projets.json", res));
router.get("/competences", (_req, res) => repondre("competences.json", res));
router.get("/parcours", (_req, res) => repondre("parcours.json", res));
router.get("/projets/:slug", async (req, res) => {
  try {
    const projets = await lireDonnees("projets.json");
    const projet = projets.find((element) => element.slug === req.params.slug);
    if (!projet) return res.status(404).json({ erreur: "Projet introuvable" });
    res.json(projet);
  } catch (erreur) {
    console.error(erreur);
    res.status(500).json({ erreur: "Impossible de lire les projets" });
  }
});

export default router;
