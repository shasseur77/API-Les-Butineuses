import { AppDataSource } from "../data-source";
import { Vente } from "../entities/Vente";

const repo = () => AppDataSource.getRepository(Vente);

export interface VenteKey {
  numMarche: number;
  codeVariete: string;
  codeFormat: string;
}

export const venteService = {
findAll: () =>
  repo().find({
    relations: { marche: true, variete: true, formatPot: true },
  }),

findOneByKey: ({ numMarche, codeVariete, codeFormat }: VenteKey) =>
  repo().findOne({
    where: { numMarche, codeVariete, codeFormat },
    relations: { marche: true, variete: true, formatPot: true },
  }),

  create: async (data: Partial<Vente>) => {
    const entity = repo().create(data);
    return repo().save(entity);
  },

  update: async (key: VenteKey, data: Partial<Vente>) => {
    const existing = await repo().findOne({
      where: {
        numMarche: key.numMarche,
        codeVariete: key.codeVariete,
        codeFormat: key.codeFormat,
      },
    });
    if (!existing) return null;
    repo().merge(existing, data);
    return repo().save(existing);
  },

  remove: async ({ numMarche, codeVariete, codeFormat }: VenteKey) => {
    const result = await repo().delete({ numMarche, codeVariete, codeFormat });
    return (result.affected ?? 0) > 0;
  },

  findByMarche: (numMarche: number) =>
    repo().find({
      where: { marche: { numMarche } },
      relations: { marche: true, variete: true, formatPot: true },
    }),
    
};