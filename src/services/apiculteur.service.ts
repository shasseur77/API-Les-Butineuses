import { AppDataSource } from "../data-source";
import { Apiculteur } from "../entities/Apiculteur";

const repo = () => AppDataSource.getRepository(Apiculteur);

export const apiculteurService = {
findAll: () => repo().find({ relations: { ruchers: true } }),

findById: (numAdherent: number) =>
  repo().findOne({
    where: { numAdherent },
    relations: { ruchers: true },
  }),

  create: async (data: Partial<Apiculteur>) => {
    const entity = repo().create(data);
    return repo().save(entity);
  },

  update: async (numAdherent: number, data: Partial<Apiculteur>) => {
    const existing = await repo().findOneBy({ numAdherent });
    if (!existing) return null;
    repo().merge(existing, data);
    return repo().save(existing);
  },

  remove: async (numAdherent: number) => {
    const result = await repo().delete({ numAdherent });
    return (result.affected ?? 0) > 0;
  },
};