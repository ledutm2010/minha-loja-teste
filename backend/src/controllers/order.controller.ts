
import type { Request, Response } from "express";
import { orderService } from "../services/order.service.js";

export class OrderController {
  async create(req: Request, res: Response) {
    const order = await orderService.create(req.body);

    return res.status(201).json({
      success: true,
      message: "Pedido criado com sucesso",
      data: order,
    });
  }

  async findAll(req: Request, res: Response) {
    const page = Number(req.query.page ?? 1);
    const limit = Number(req.query.limit ?? 10);

    const result = await orderService.findAll(page, limit);

    return res.status(200).json({
      success: true,
      data: result,
    });
  }

  async findById(req: Request, res: Response) {
    const id = String(req.params.id);
    const order = await orderService.findById(id);

    return res.status(200).json({
      success: true,
      data: order,
    });
  }
}

export const orderController = new OrderController();
