import { Router } from "express";
import { rucherService } from "../services/rucher.service";

const router = Router();

router.get("/", async (_req, res) => {
  try {
    const items = await rucherService.findAll();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: "Erreur serveur", details: String(err) });
  }
});

router.get("/:codeRucher", async (req, res) => {
  const item = await rucherService.findByCode(req.params.codeRucher);
  if (!item) return res.status(404).json({ error: "Rucher introuvable" });
  res.json(item);
});

router.post("/", async (req, res) => {
  try {
    const created = await rucherService.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: "Création impossible", details: String(err) });
  }
});

router.patch("/:codeRucher", async (req, res) => {
  try {
    const updated = await rucherService.update(req.params.codeRucher, req.body);
    if (!updated) return res.status(404).json({ error: "Rucher introuvable" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: "Mise à jour impossible", details: String(err) });
  }
});

router.delete("/:codeRucher", async (req, res) => {
  const deleted = await rucherService.remove(req.params.codeRucher);
  if (!deleted) return res.status(404).json({ error: "Rucher introuvable" });
  res.status(204).send();
});

export default router;