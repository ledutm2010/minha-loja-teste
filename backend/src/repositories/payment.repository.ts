
import {
  OrderStatus,
  PaymentStatus,
} from "@prisma/client";

import { prisma } from "../config/database.js";

export interface CreatePaymentInput {
  orderId: string;
  amount: number;
  method: string;
  provider: string;
  transactionId?: string;
  checkoutUrl?: string;
  pixCode?: string;
  status: PaymentStatus;
  simulated: boolean;
}

export class PaymentRepository {
  findOrderById(orderId: string) {
    return prisma.order.findUnique({
      where: { id: orderId },
      include: {
        payment: true,
      },
    });
  }

  findPaymentById(paymentId: string) {
    return prisma.payment.findUnique({
      where: { id: paymentId },
    });
  }

  create(
    data: CreatePaymentInput,
    orderStatus: OrderStatus
  ) {
    return prisma.$transaction(async (transaction) => {
      const payment = await transaction.payment.create({
        data: {
          orderId: data.orderId,
          amount: data.amount,
          method: data.method,
          provider: data.provider,
          transactionId: data.transactionId,
          checkoutUrl: data.checkoutUrl,
          pixCode: data.pixCode,
          status: data.status,
          simulated: data.simulated,
        },
      });

      await transaction.order.update({
        where: { id: data.orderId },
        data: { status: orderStatus },
      });

      return payment;
    });
  }

  updateStatus(
    paymentId: string,
    paymentStatus: PaymentStatus,
    orderStatus: OrderStatus
  ) {
    return prisma.$transaction(async (transaction) => {
      const payment = await transaction.payment.update({
        where: { id: paymentId },
        data: { status: paymentStatus },
      });

      await transaction.order.update({
        where: { id: payment.orderId },
        data: { status: orderStatus },
      });

      return payment;
    });
  }
}

export const paymentRepository = new PaymentRepository();
