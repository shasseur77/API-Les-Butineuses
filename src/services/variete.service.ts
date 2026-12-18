import { AppDataSource } from "../data-source";
import { Variete } from "../entities/Variete";

const repo = () => AppDataSource.getRepository(Variete);

export const varieteService = {
  findAll: () => repo().find(),

  findByCode: (codeVariete: string) =>
    repo().findOne({ where: { codeVariete } }),

  create: async (data: Partial<Variete>) => {
    const entity = repo().create(data);
    return repo().save(entity);
  },

  update: async (codeVariete: string, data: Partial<Variete>) => {
    const existing = await repo().findOneBy({ codeVariete });
    if (!existing) return null;
    repo().merge(existing, data);
    return repo().save(existing);
  },

  remove: async (codeVariete: string) => {
    const result = await repo().delete({ codeVariete });
    return (result.affected ?? 0) > 0;
  },
};