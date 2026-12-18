import { AppDataSource } from "../data-source";
import { FormatPot } from "../entities/FormatPot";

const repo = () => AppDataSource.getRepository(FormatPot);

export const formatPotService = {
findAll: () => repo().find({ relations: { ventes: true } }),

findByCode: (codeFormat: string) =>
  repo().findOne({
    where: { codeFormat },
    relations: { ventes: true },
  }),

  create: async (data: Partial<FormatPot>) => {
    const entity = repo().create(data);
    return repo().save(entity);
  },

  update: async (codeFormat: string, data: Partial<FormatPot>) => {
    const existing = await repo().findOneBy({ codeFormat });
    if (!existing) return null;
    repo().merge(existing, data);
    return repo().save(existing);
  },

  remove: async (codeFormat: string) => {
    const result = await repo().delete({ codeFormat });
    return (result.affected ?? 0) > 0;
  },
};