
import { orderRepository } from "../repositories/order.repository.js";
import { AppError } from "../errors/app-error.js";
import type { CreateOrderInput } from "../validators/order.validator.js";

export class OrderService {
  async create(data: CreateOrderInput) {
    try {
      return await orderRepository.create(data);
    } catch (error) {
      if (
        error instanceof Error &&
        error.message === "Um ou mais produtos não estão disponíveis"
      ) {
        throw new AppError(error.message, 400);
      }

      throw error;
    }
  }

  async findById(id: string) {
    const order = await orderRepository.findById(id);

    if (!order) {
      throw new AppError("Pedido não encontrado", 404);
    }

    return order;
  }
}

export const orderService = new OrderService();
