
import { prisma } from "../config/database.js";
import type { CreateOrderInput } from "../validators/order.validator.js";

export class OrderRepository {
  async create(data: CreateOrderInput) {
    return prisma.$transaction(async (transaction) => {
      const productIds = [
        ...new Set(data.items.map((item) => item.productId)),
      ];

      const products = await transaction.product.findMany({
        where: {
          id: { in: productIds },
          active: true,
        },
      });

      if (products.length !== productIds.length) {
        throw new Error("Um ou mais produtos não estão disponíveis");
      }

      const items = data.items.map((item) => {
        const product = products.find(
          (current) => current.id === item.productId
        )!;

        return {
          productId: product.id,
          productName: product.name,
          unitPrice: product.price,
          quantity: item.quantity,
          subtotal: product.price * item.quantity,
        };
      });

      const total = items.reduce(
        (sum, item) => sum + item.subtotal,
        0
      );

      return transaction.order.create({
        data: {
          customerName: data.customerName,
          customerEmail: data.customerEmail,
          customerPhone: data.customerPhone,
          street: data.street,
          number: data.number,
          complement: data.complement,
          neighborhood: data.neighborhood,
          city: data.city,
          state: data.state,
          postalCode: data.postalCode,
          total,
          items: {
            create: items,
          },
        },
        include: {
          items: true,
        },
      });
    });
  }

  async findAll(page: number, limit: number) {
    const skip = (page - 1) * limit;

    const [orders, total] = await prisma.$transaction([
      prisma.order.findMany({
        skip,
        take: limit,
        orderBy: {
          createdAt: "desc",
        },
        include: {
          items: true,
          payment: true,
        },
      }),
      prisma.order.count(),
    ]);

    return {
      orders,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  findById(id: string) {
    return prisma.order.findUnique({
      where: { id },
      include: {
        items: true,
        payment: true,
      },
    });
  }
}

export const orderRepository = new OrderRepository();
