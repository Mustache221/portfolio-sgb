import express from "express";
import cors from "cors";
import contenu from "./routes/contenu.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(cors({
  origin: process.env.FRONTEND_URL ? process.env.FRONTEND_URL.split(",") : true
}));
app.use("/api", contenu);
app.get("/api/sante", (_req, res) => res.json({ statut: "ok", service: "Portfolio SGB API" }));
app.use((_req, res) => res.status(404).json({ erreur: "Ressource introuvable" }));

if (!process.env.VERCEL) {
  app.listen(PORT, () => console.log(`API disponible sur http://localhost:${PORT}`));
}

export default app;
