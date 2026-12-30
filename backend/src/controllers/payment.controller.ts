import type { Request, Response } from "express";

import { AppError } from "../errors/app-error.js";
import { paymentService } from "../services/payment.service.js";

export class PaymentController {
  async createPixPayment(req: Request, res: Response) {
    const id = req.params.id;

    if (typeof id !== "string" || !id.trim()) {
      throw new AppError("ID do pedido inválido", 400);
    }

    const result = await paymentService.createPixPayment(id);

    res.status(201).json(result);
  }

  async getPaymentById(req: Request, res: Response) {
    const id = req.params.id;

    if (typeof id !== "string" || !id.trim()) {
      throw new AppError("ID do pagamento inválido", 400);
    }

    const payment = await paymentService.getPaymentById(id);

    res.status(200).json(payment);
  }

  async cancelPayment(req: Request, res: Response) {
    const id = req.params.id;

    if (typeof id !== "string" || !id.trim()) {
      throw new AppError("ID do pagamento inválido", 400);
    }

    const result = await paymentService.cancelPayment(id);

    res.status(200).json(result);
  }
}

export const paymentController = new PaymentController();