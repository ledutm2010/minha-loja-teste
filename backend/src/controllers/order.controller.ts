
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
