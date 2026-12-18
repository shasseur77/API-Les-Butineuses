import { HttpError } from "../middlewares/errorHandler";

export function assertOneOf<T extends string>(
  value: unknown,
  allowed: readonly T[],
  fieldName: string
): T {
  if (typeof value !== "string" || !allowed.includes(value as T)) {
    throw new HttpError(
      400,
      `Valeur invalide pour '${fieldName}'. Valeurs autorisées : ${allowed.join(", ")}.`
    );
  }
  return value as T;
}

export function assertNonEmptyString(value: unknown, fieldName: string): string {
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new HttpError(400, `Le champ '${fieldName}' est requis et doit être non vide.`);
  }
  return value.trim();
}

export function assertPositiveInt(value: unknown, fieldName: string): number {
  const num = typeof value === "number" ? value : Number(value);
  if (!Number.isInteger(num) || num <= 0) {
    throw new HttpError(400, `Le champ '${fieldName}' doit être un entier positif.`);
  }
  return num;
}