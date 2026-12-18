import { Router } from "express";
import { venteService } from "../services/vente.service";

const router = Router();

function parseKey(params: Record<string, string>) {
  const numMarche = Number(params.numMarche);
  const codeVariete = params.codeVariete;
  const codeFormat = params.codeFormat;

  if (Number.isNaN(numMarche) || !codeVariete || !codeFormat) {
    return null;
  }
  return { numMarche, codeVariete, codeFormat };
}

router.get("/", async (_req, res) => {
  try {
    const items = await venteService.findAll();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: "Erreur serveur", details: String(err) });
  }
});

router.get("/:numMarche/:codeVariete/:codeFormat", async (req, res) => {
  const key = parseKey(req.params);
  if (!key) {
    return res.status(400).json({ error: "Clé de vente invalide" });
  }
  const item = await venteService.findOneByKey(key);
  if (!item) return res.status(404).json({ error: "Vente introuvable" });
  res.json(item);
});

router.post("/", async (req, res) => {
  try {
    const created = await venteService.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: "Création impossible", details: String(err) });
  }
});

router.patch("/:numMarche/:codeVariete/:codeFormat", async (req, res) => {
  const key = parseKey(req.params);
  if (!key) {
    return res.status(400).json({ error: "Clé de vente invalide" });
  }
  try {
    const updated = await venteService.update(key, req.body);
    if (!updated) return res.status(404).json({ error: "Vente introuvable" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: "Mise à jour impossible", details: String(err) });
  }
});

router.delete("/:numMarche/:codeVariete/:codeFormat", async (req, res) => {
  const key = parseKey(req.params);
  if (!key) {
    return res.status(400).json({ error: "Clé de vente invalide" });
  }
  const deleted = await venteService.remove(key);
  if (!deleted) return res.status(404).json({ error: "Vente introuvable" });
  res.status(204).send();
});

export default router;