import { NextFunction, Request, Response } from "express";

export class HttpError extends Error {
  status: number;
  details?: unknown;

  constructor(status: number, message: string, details?: unknown) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

function getPgCode(err: unknown): string | undefined {
  if (!err || typeof err !== "object") return undefined;
  const record = err as { code?: unknown; driverError?: { code?: unknown } };
  if (typeof record.code === "string") return record.code;
  if (record.driverError && typeof record.driverError.code === "string") {
    return record.driverError.code;
  }
  return undefined;
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  if (err instanceof HttpError) {
    return res.status(err.status).json({
      error: err.message,
      ...(err.details !== undefined ? { details: err.details } : {}),
    });
  }

  const pgCode = getPgCode(err);

  if (pgCode === "23505") {
    return res.status(409).json({
      error: "Conflit : un enregistrement avec cet identifiant existe déjà.",
    });
  }

  if (pgCode === "23503") {
    return res.status(400).json({
      error: "Référence invalide : l'entité liée n'existe pas en base.",
    });
  }

  if (pgCode === "22P02") {
    return res.status(400).json({
      error: "Format de donnée invalide pour la base de données.",
    });
  }

  console.error("Erreur non gérée :", err);
  return res.status(500).json({
    error: "Erreur interne du serveur.",
  });
}