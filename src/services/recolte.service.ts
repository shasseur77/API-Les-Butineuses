import { AppDataSource } from "../data-source";
import { Recolte } from "../entities/Recolte";

const repo = () => AppDataSource.getRepository(Recolte);

export const recolteService = {
findAll: () =>
  repo().find({ relations: { ruche: true, variete: true } }),

findByNum: (numRecolte: number) =>
  repo().findOne({
    where: { numRecolte },
    relations: { ruche: true, variete: true },
  }),

  create: async (data: Partial<Recolte>) => {
    const entity = repo().create(data);
    return repo().save(entity);
  },

  update: async (numRecolte: number, data: Partial<Recolte>) => {
    const existing = await repo().findOneBy({ numRecolte });
    if (!existing) return null;
    repo().merge(existing, data);
    return repo().save(existing);
  },

  remove: async (numRecolte: number) => {
    const result = await repo().delete({ numRecolte });
    return (result.affected ?? 0) > 0;
  },

  findByRuche: (numRuche: number) =>
    repo().find({
      where: { ruche: { numRuche } },
      relations: { ruche: true, variete: true },
    }),
    
};