import { Router } from "express";
import { formatPotService } from "../services/formatPot.service";

const router = Router();

router.get("/", async (_req, res) => {
  try {
    const items = await formatPotService.findAll();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: "Erreur serveur", details: String(err) });
  }
});

router.get("/:codeFormat", async (req, res) => {
  const item = await formatPotService.findByCode(req.params.codeFormat);
  if (!item) return res.status(404).json({ error: "Format de pot introuvable" });
  res.json(item);
});

router.post("/", async (req, res) => {
  try {
    const created = await formatPotService.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: "Création impossible", details: String(err) });
  }
});

router.patch("/:codeFormat", async (req, res) => {
  try {
    const updated = await formatPotService.update(req.params.codeFormat, req.body);
    if (!updated) return res.status(404).json({ error: "Format de pot introuvable" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: "Mise à jour impossible", details: String(err) });
  }
});

router.delete("/:codeFormat", async (req, res) => {
  const deleted = await formatPotService.remove(req.params.codeFormat);
  if (!deleted) return res.status(404).json({ error: "Format de pot introuvable" });
  res.status(204).send();
});

export default router;