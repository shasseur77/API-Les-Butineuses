import { AppDataSource } from "../data-source";
import { Ruche } from "../entities/Ruche";

const repo = () => AppDataSource.getRepository(Ruche);

export const rucheService = {
findAll: () =>
  repo().find({
    relations: { visites: true, recoltes: true, emplacements: true },
  }),

findByNum: (numRuche: number) =>
  repo().findOne({
    where: { numRuche },
    relations: { visites: true, recoltes: true, emplacements: true },
  }),

  create: async (data: Partial<Ruche>) => {
    const entity = repo().create(data);
    return repo().save(entity);
  },

  update: async (numRuche: number, data: Partial<Ruche>) => {
    const existing = await repo().findOneBy({ numRuche });
    if (!existing) return null;
    repo().merge(existing, data);
    return repo().save(existing);
  },

  remove: async (numRuche: number) => {
    const result = await repo().delete({ numRuche });
    return (result.affected ?? 0) > 0;
  },
};