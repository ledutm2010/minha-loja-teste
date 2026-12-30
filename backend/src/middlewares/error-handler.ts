
import type {
  Request,
  Response,
  NextFunction,
} from "express";
import { Prisma } from "@prisma/client";
import { AppError } from "../errors/app-error.js";

export function errorHandler(
  error: unknown,
  _req: Request,
  res: Response,
  next: NextFunction
) {
  if (res.headersSent) {
    return next(error);
  }

  if (error instanceof AppError) {
    return res.status(error.statusCode).json({
      success: false,
      message: error.message,
    });
  }

  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === "P2025") {
      return res.status(404).json({
        success: false,
        message: "Registro não encontrado",
      });
    }

    if (error.code === "P2002") {
      return res.status(409).json({
        success: false,
        message: "Registro já cadastrado",
      });
    }
  }

  console.error("Erro não tratado:", error);

  return res.status(500).json({
    success: false,
    message: "Erro interno do servidor",
  });
}
