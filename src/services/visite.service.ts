import { AppDataSource } from "../data-source";
import { Visite } from "../entities/Visite";

const repo = () => AppDataSource.getRepository(Visite);

export interface VisiteKey {
  numAdherent: number;
  numRuche: number;
  dateVisite: string;
}

export const visiteService = {
findAll: () =>
  repo().find({ relations: { apiculteur: true, ruche: true } }),

findOneByKey: ({ numAdherent, numRuche, dateVisite }: VisiteKey) =>
  repo().findOne({
    where: { numAdherent, numRuche, dateVisite },
    relations: { apiculteur: true, ruche: true },
  }),

  create: async (data: Partial<Visite>) => {
    const entity = repo().create(data);
    return repo().save(entity);
  },

  update: async (key: VisiteKey, data: Partial<Visite>) => {
    const existing = await repo().findOne({
      where: {
        numAdherent: key.numAdherent,
        numRuche: key.numRuche,
        dateVisite: key.dateVisite,
      },
    });
    if (!existing) return null;
    repo().merge(existing, data);
    return repo().save(existing);
  },

  remove: async ({ numAdherent, numRuche, dateVisite }: VisiteKey) => {
    const result = await repo().delete({ numAdherent, numRuche, dateVisite });
    return (result.affected ?? 0) > 0;
  },
};