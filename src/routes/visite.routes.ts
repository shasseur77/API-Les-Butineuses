import { Router } from "express";
import { visiteService } from "../services/visite.service";

const router = Router();

function parseKey(params: Record<string, string>) {
  const numAdherent = Number(params.numAdherent);
  const numRuche = Number(params.numRuche);
  const dateVisite = params.dateVisite;

  if (Number.isNaN(numAdherent) || Number.isNaN(numRuche) || !dateVisite) {
    return null;
  }
  return { numAdherent, numRuche, dateVisite };
}

router.get("/", async (_req, res) => {
  try {
    const items = await visiteService.findAll();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: "Erreur serveur", details: String(err) });
  }
});

router.get("/:numAdherent/:numRuche/:dateVisite", async (req, res) => {
  const key = parseKey(req.params);
  if (!key) {
    return res.status(400).json({ error: "Clé de visite invalide" });
  }
  const item = await visiteService.findOneByKey(key);
  if (!item) return res.status(404).json({ error: "Visite introuvable" });
  res.json(item);
});

router.post("/", async (req, res) => {
  try {
    const created = await visiteService.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: "Création impossible", details: String(err) });
  }
});

router.patch("/:numAdherent/:numRuche/:dateVisite", async (req, res) => {
  const key = parseKey(req.params);
  if (!key) {
    return res.status(400).json({ error: "Clé de visite invalide" });
  }
  try {
    const updated = await visiteService.update(key, req.body);
    if (!updated) return res.status(404).json({ error: "Visite introuvable" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: "Mise à jour impossible", details: String(err) });
  }
});

router.delete("/:numAdherent/:numRuche/:dateVisite", async (req, res) => {
  const key = parseKey(req.params);
  if (!key) {
    return res.status(400).json({ error: "Clé de visite invalide" });
  }
  const deleted = await visiteService.remove(key);
  if (!deleted) return res.status(404).json({ error: "Visite introuvable" });
  res.status(204).send();
});

export default router;