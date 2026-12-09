import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const dossier = fileURLToPath(new URL("../data/", import.meta.url));

export async function lireDonnees(fichier) {
  const contenu = await readFile(path.join(dossier, fichier), "utf8");
  return JSON.parse(contenu);
}
