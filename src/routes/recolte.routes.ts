import { Router } from "express";
import { recolteService } from "../services/recolte.service";

const router = Router();

router.get("/", async (_req, res) => {
  try {
    const items = await recolteService.findAll();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: "Erreur serveur", details: String(err) });
  }
});

router.get("/:numRecolte", async (req, res) => {
  const num = Number(req.params.numRecolte);
  if (Number.isNaN(num)) {
    return res.status(400).json({ error: "numRecolte invalide" });
  }
  const item = await recolteService.findByNum(num);
  if (!item) return res.status(404).json({ error: "Récolte introuvable" });
  res.json(item);
});

router.post("/", async (req, res) => {
  try {
    const created = await recolteService.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: "Création impossible", details: String(err) });
  }
});

router.patch("/:numRecolte", async (req, res) => {
  const num = Number(req.params.numRecolte);
  if (Number.isNaN(num)) {
    return res.status(400).json({ error: "numRecolte invalide" });
  }
  try {
    const updated = await recolteService.update(num, req.body);
    if (!updated) return res.status(404).json({ error: "Récolte introuvable" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: "Mise à jour impossible", details: String(err) });
  }
});

router.delete("/:numRecolte", async (req, res) => {
  const num = Number(req.params.numRecolte);
  if (Number.isNaN(num)) {
    return res.status(400).json({ error: "numRecolte invalide" });
  }
  const deleted = await recolteService.remove(num);
  if (!deleted) return res.status(404).json({ error: "Récolte introuvable" });
  res.status(204).send();
});

export default router;