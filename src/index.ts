import "reflect-metadata";
import express from "express";
import dotenv from "dotenv";
import { AppDataSource } from "./data-source";

import apiculteurRoutes from "./routes/apiculteur.routes";
import rucherRoutes from "./routes/rucher.routes";
import rucheRoutes from "./routes/ruche.routes";
import varieteRoutes from "./routes/variete.routes";
import visiteRoutes from "./routes/visite.routes";
import recolteRoutes from "./routes/recolte.routes";
import emplacementRoutes from "./routes/emplacement.routes";
import marcheRoutes from "./routes/marche.routes";
import formatPotRoutes from "./routes/formatPot.routes";
import venteRoutes from "./routes/vente.routes";

import { errorHandler } from "./middlewares/errorHandler";

dotenv.config();

const app = express();
app.use(express.json());


const PORT = Number(process.env.PORT) || 3000;

app.get("/health", (_req, res) => {
  res.json({ status: "ok", database: AppDataSource.isInitialized ? "connected" : "disconnected" });
});

app.get("/api", (_req, res) => {
  res.json({
    message: "API Les Butineuses opérationnelle",
    endpoints: [
      "/api/apiculteurs",
      "/api/ruchers",
      "/api/ruches",
      "/api/varietes",
      "/api/visites",
      "/api/recoltes",
      "/api/emplacements",
      "/api/marches",
      "/api/formats-pot",
      "/api/ventes",
    ],
  });
});

app.use("/api/apiculteurs", apiculteurRoutes);
app.use("/api/ruchers", rucherRoutes);
app.use("/api/ruches", rucheRoutes);
app.use("/api/varietes", varieteRoutes);
app.use("/api/visites", visiteRoutes);
app.use("/api/recoltes", recolteRoutes);
app.use("/api/emplacements", emplacementRoutes);
app.use("/api/marches", marcheRoutes);
app.use("/api/formats-pot", formatPotRoutes);
app.use("/api/ventes", venteRoutes);

app.use((_req, res) => {
  res.status(404).json({ error: "Route introuvable" });
});

app.use(errorHandler);

AppDataSource.initialize()
  .then(() => {
    console.log("Connexion PostgreSQL réussie et tables synchronisées.");
    app.listen(PORT, () => {
      console.log(`API en écoute sur http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Erreur d'initialisation de la base de données :", error);
  });