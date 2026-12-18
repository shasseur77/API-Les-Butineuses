import { AppDataSource } from "../data-source";
import { Emplacement } from "../entities/Emplacement";

const repo = () => AppDataSource.getRepository(Emplacement);

export interface EmplacementKey {
  numRuche: number;
  codeRucher: string;
  dateDebut: string;
}

export const emplacementService = {
findAll: () =>
  repo().find({ relations: { ruche: true, rucher: true } }),

findOneByKey: ({ numRuche, codeRucher, dateDebut }: EmplacementKey) =>
  repo().findOne({
    where: { numRuche, codeRucher, dateDebut },
    relations: { ruche: true, rucher: true },
  }),

  create: async (data: Partial<Emplacement>) => {
    const entity = repo().create(data);
    return repo().save(entity);
  },

  update: async (key: EmplacementKey, data: Partial<Emplacement>) => {
    const existing = await repo().findOne({
      where: {
        numRuche: key.numRuche,
        codeRucher: key.codeRucher,
        dateDebut: key.dateDebut,
      },
    });
    if (!existing) return null;
    repo().merge(existing, data);
    return repo().save(existing);
  },

  remove: async ({ numRuche, codeRucher, dateDebut }: EmplacementKey) => {
    const result = await repo().delete({ numRuche, codeRucher, dateDebut });
    return (result.affected ?? 0) > 0;
  },
};