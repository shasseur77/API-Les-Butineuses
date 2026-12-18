import { Router } from "express";
import { emplacementService } from "../services/emplacement.service";

const router = Router();

function parseKey(params: Record<string, string>) {
  const numRuche = Number(params.numRuche);
  const codeRucher = params.codeRucher;
  const dateDebut = params.dateDebut;

  if (Number.isNaN(numRuche) || !codeRucher || !dateDebut) {
    return null;
  }
  return { numRuche, codeRucher, dateDebut };
}

router.get("/", async (_req, res) => {
  try {
    const items = await emplacementService.findAll();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: "Erreur serveur", details: String(err) });
  }
});

router.get("/:numRuche/:codeRucher/:dateDebut", async (req, res) => {
  const key = parseKey(req.params);
  if (!key) {
    return res.status(400).json({ error: "Clé d'emplacement invalide" });
  }
  const item = await emplacementService.findOneByKey(key);
  if (!item) return res.status(404).json({ error: "Emplacement introuvable" });
  res.json(item);
});

router.post("/", async (req, res) => {
  try {
    const created = await emplacementService.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: "Création impossible", details: String(err) });
  }
});

router.patch("/:numRuche/:codeRucher/:dateDebut", async (req, res) => {
  const key = parseKey(req.params);
  if (!key) {
    return res.status(400).json({ error: "Clé d'emplacement invalide" });
  }
  try {
    const updated = await emplacementService.update(key, req.body);
    if (!updated) return res.status(404).json({ error: "Emplacement introuvable" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: "Mise à jour impossible", details: String(err) });
  }
});

router.delete("/:numRuche/:codeRucher/:dateDebut", async (req, res) => {
  const key = parseKey(req.params);
  if (!key) {
    return res.status(400).json({ error: "Clé d'emplacement invalide" });
  }
  const deleted = await emplacementService.remove(key);
  if (!deleted) return res.status(404).json({ error: "Emplacement introuvable" });
  res.status(204).send();
});

export default router;