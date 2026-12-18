import { Router } from "express";
import { marcheService } from "../services/marche.service";
import { venteService } from "../services/vente.service";

const router = Router();

router.get("/", async (_req, res) => {
  try {
    const items = await marcheService.findAll();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: "Erreur serveur", details: String(err) });
  }
});

router.get("/:numMarche/ventes", async (req, res, next) => {
  try {
    const numMarche = Number(req.params.numMarche);
    if (!Number.isInteger(numMarche) || numMarche <= 0) {
      return res.status(400).json({ error: "numMarche invalide" });
    }
    const ventes = await venteService.findByMarche(numMarche);
    res.json(ventes);
  } catch (err) {
    next(err);
  }
});

router.post("/", async (req, res) => {
  try {
    const created = await marcheService.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: "Création impossible", details: String(err) });
  }
});

router.patch("/:numMarche", async (req, res) => {
  const num = Number(req.params.numMarche);
  if (Number.isNaN(num)) {
    return res.status(400).json({ error: "numMarche invalide" });
  }
  try {
    const updated = await marcheService.update(num, req.body);
    if (!updated) return res.status(404).json({ error: "Marché introuvable" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: "Mise à jour impossible", details: String(err) });
  }
});

router.delete("/:numMarche", async (req, res) => {
  const num = Number(req.params.numMarche);
  if (Number.isNaN(num)) {
    return res.status(400).json({ error: "numMarche invalide" });
  }
  const deleted = await marcheService.remove(num);
  if (!deleted) return res.status(404).json({ error: "Marché introuvable" });
  res.status(204).send();
});

export default router;