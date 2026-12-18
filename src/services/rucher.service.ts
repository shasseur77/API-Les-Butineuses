import { AppDataSource } from "../data-source";
import { Rucher } from "../entities/Rucher";

const repo = () => AppDataSource.getRepository(Rucher);

export const rucherService = {
findAll: () =>
  repo().find({ relations: { responsable: true, emplacements: true } }),

findByCode: (codeRucher: string) =>
  repo().findOne({
    where: { codeRucher },
    relations: { responsable: true, emplacements: true },
  }),

  create: async (data: Partial<Rucher>) => {
    const entity = repo().create(data);
    return repo().save(entity);
  },

  update: async (codeRucher: string, data: Partial<Rucher>) => {
    const existing = await repo().findOneBy({ codeRucher });
    if (!existing) return null;
    repo().merge(existing, data);
    return repo().save(existing);
  },

  remove: async (codeRucher: string) => {
    const result = await repo().delete({ codeRucher });
    return (result.affected ?? 0) > 0;
  },

  findByApiculteur: (numAdherent: number) =>
    repo().find({
      where: { responsable: { numAdherent } },
      relations: { responsable: true, emplacements: true },
    }),


};