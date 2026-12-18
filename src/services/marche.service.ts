import { AppDataSource } from "../data-source";
import { Marche } from "../entities/Marche";

const repo = () => AppDataSource.getRepository(Marche);

export const marcheService = {
findAll: () => repo().find({ relations: { ventes: true } }),

findByNum: (numMarche: number) =>
  repo().findOne({
    where: { numMarche },
    relations: { ventes: true },
  }),

  create: async (data: Partial<Marche>) => {
    const entity = repo().create(data);
    return repo().save(entity);
  },

  update: async (numMarche: number, data: Partial<Marche>) => {
    const existing = await repo().findOneBy({ numMarche });
    if (!existing) return null;
    repo().merge(existing, data);
    return repo().save(existing);
  },

  remove: async (numMarche: number) => {
    const result = await repo().delete({ numMarche });
    return (result.affected ?? 0) > 0;
  },
};