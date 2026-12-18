import { Router } from "express";
import { rucheService } from "../services/ruche.service";
import { recolteService } from "../services/recolte.service";

const router = Router();

router.get("/", async (_req, res) => {
  try {
    const items = await rucheService.findAll();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: "Erreur serveur", details: String(err) });
  }
});

router.get("/:numRuche/recoltes", async (req, res, next) => {
  try {
    const numRuche = Number(req.params.numRuche);
    if (!Number.isInteger(numRuche) || numRuche <= 0) {
      return res.status(400).json({ error: "numRuche invalide" });
    }
    const recoltes = await recolteService.findByRuche(numRuche);
    res.json(recoltes);
  } catch (err) {
    next(err);
  }
});

router.post("/", async (req, res) => {
  try {
    const created = await rucheService.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: "Création impossible", details: String(err) });
  }
});

router.patch("/:numRuche", async (req, res) => {
  const num = Number(req.params.numRuche);
  if (Number.isNaN(num)) {
    return res.status(400).json({ error: "numRuche invalide" });
  }
  try {
    const updated = await rucheService.update(num, req.body);
    if (!updated) return res.status(404).json({ error: "Ruche introuvable" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: "Mise à jour impossible", details: String(err) });
  }
});

router.delete("/:numRuche", async (req, res) => {
  const num = Number(req.params.numRuche);
  if (Number.isNaN(num)) {
    return res.status(400).json({ error: "numRuche invalide" });
  }
  const deleted = await rucheService.remove(num);
  if (!deleted) return res.status(404).json({ error: "Ruche introuvable" });
  res.status(204).send();
});

export default router;