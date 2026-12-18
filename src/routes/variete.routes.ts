import { Router } from "express";
import { varieteService } from "../services/variete.service";

const router = Router();

router.get("/", async (_req, res) => {
  try {
    const items = await varieteService.findAll();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: "Erreur serveur", details: String(err) });
  }
});

router.get("/:codeVariete", async (req, res) => {
  const item = await varieteService.findByCode(req.params.codeVariete);
  if (!item) return res.status(404).json({ error: "Variété introuvable" });
  res.json(item);
});

router.post("/", async (req, res) => {
  try {
    const created = await varieteService.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: "Création impossible", details: String(err) });
  }
});

router.patch("/:codeVariete", async (req, res) => {
  try {
    const updated = await varieteService.update(req.params.codeVariete, req.body);
    if (!updated) return res.status(404).json({ error: "Variété introuvable" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: "Mise à jour impossible", details: String(err) });
  }
});

router.delete("/:codeVariete", async (req, res) => {
  const deleted = await varieteService.remove(req.params.codeVariete);
  if (!deleted) return res.status(404).json({ error: "Variété introuvable" });
  res.status(204).send();
});

export default router;