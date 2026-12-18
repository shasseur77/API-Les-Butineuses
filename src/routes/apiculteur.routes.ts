import { Router } from "express";
import { apiculteurService } from "../services/apiculteur.service";
import { rucherService } from "../services/rucher.service";

const router = Router();

router.get("/", async (_req, res) => {
  try {
    const items = await apiculteurService.findAll();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: "Erreur serveur", details: String(err) });
  }
});

router.get("/:numAdherent/ruchers", async (req, res, next) => {
  try {
    const numAdherent = Number(req.params.numAdherent);
    if (!Number.isInteger(numAdherent) || numAdherent <= 0) {
      return res.status(400).json({ error: "numAdherent invalide" });
    }
    const ruchers = await rucherService.findByApiculteur(numAdherent);
    res.json(ruchers);
  } catch (err) {
    next(err);
  }
});

router.post("/", async (req, res) => {
  try {
    const created = await apiculteurService.create(req.body);
    res.status(201).json(created);
  } catch (err) {
    res.status(400).json({ error: "Création impossible", details: String(err) });
  }
});

router.patch("/:numAdherent", async (req, res) => {
  const id = Number(req.params.numAdherent);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: "numAdherent invalide" });
  }
  try {
    const updated = await apiculteurService.update(id, req.body);
    if (!updated) return res.status(404).json({ error: "Apiculteur introuvable" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: "Mise à jour impossible", details: String(err) });
  }
});

router.delete("/:numAdherent", async (req, res) => {
  const id = Number(req.params.numAdherent);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: "numAdherent invalide" });
  }
  const deleted = await apiculteurService.remove(id);
  if (!deleted) return res.status(404).json({ error: "Apiculteur introuvable" });
  res.status(204).send();
});

export default router;