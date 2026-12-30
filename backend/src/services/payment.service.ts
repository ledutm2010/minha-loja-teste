/*import {
  OrderStatus,
  PaymentStatus,
} from "@prisma/client";

import { AppError } from "../errors/app-error.js";
import { juntosSeFazClient } from "../integrations/payment/juntos-se-faz.client.js";
import { paymentRepository } from "../repositories/payment.repository.js";

export class PaymentService {
  async createPixPayment(orderId: string) {
    const order = await paymentRepository.findOrderById(orderId);

    if (!order) {
      throw new AppError("Pedido não encontrado", 404);
    }

    if (order.status !== OrderStatus.PENDING) {
      throw new AppError(
        "Este pedido não está disponível para pagamento",
        409
      );
    }

    if (order.payment) {
      throw new AppError(
        "Este pedido já possui um pagamento registrado",
        409
      );
    }

    const gatewayPayment =
      await juntosSeFazClient.createPixPayment({
        amountInCents: order.total,
        orderId: order.id,
        customerName: order.customerName,
        customerEmail: order.customerEmail,
      });

    const paymentStatus = this.mapPaymentStatus(
      gatewayPayment.status
    );

    const orderStatus = this.mapOrderStatus(
      gatewayPayment.status
    );

    const payment = await paymentRepository.create(
      {
        orderId: order.id,
        amount: order.total,
        method: "PIX",
        provider: "JUNTOS_SE_FAZ",
        transactionId: gatewayPayment.id,
        pixCode: gatewayPayment.pix_code,
        status: paymentStatus,
        simulated: gatewayPayment.simulated,
      },
      orderStatus
    );

    return {
      payment,
      gateway: {
        environment: gatewayPayment.environment,
        simulated: gatewayPayment.simulated,
        pixCode: gatewayPayment.pix_code,
      },
    };
  }

  async getPaymentById(paymentId: string) {
    const payment =
      await paymentRepository.findPaymentById(paymentId);

    if (!payment) {
      throw new AppError("Pagamento não encontrado", 404);
    }

    return payment;
  }

  async cancelPayment(paymentId: string) {
    const payment =
      await paymentRepository.findPaymentById(paymentId);

    if (!payment) {
      throw new AppError("Pagamento não encontrado", 404);
    }

    if (payment.status !== PaymentStatus.PENDING) {
      throw new AppError(
        "Somente pagamentos pendentes podem ser cancelados",
        409
      );
    }

    if (!payment.transactionId) {
      throw new AppError(
        "Pagamento não possui identificação no gateway",
        409
      );
    }

    const gatewayResult =
      await juntosSeFazClient.cancelPayment(
        payment.transactionId
      );

    const updatedPayment =
      await paymentRepository.updateStatus(
        payment.id,
        PaymentStatus.CANCELLED,
        OrderStatus.CANCELLED
      );

    return {
      payment: updatedPayment,
      gateway: {
        environment: gatewayResult.environment,
        simulated: gatewayResult.simulated,
        status: gatewayResult.status,
      },
    };
  }

  private mapPaymentStatus(
    status: string
  ): PaymentStatus {
    switch (status) {
      case "approved":
        return PaymentStatus.APPROVED;

      case "declined":
        return PaymentStatus.DECLINED;

      case "failed":
        return PaymentStatus.FAILED;

      default:
        return PaymentStatus.PENDING;
    }
  }

  private mapOrderStatus(
    status: string
  ): OrderStatus {
    switch (status) {
      case "approved":
        return OrderStatus.PAID;

      case "declined":
      case "failed":
        return OrderStatus.PAYMENT_FAILED;

      default:
        return OrderStatus.PENDING;
    }
  }
}

export const paymentService = new PaymentService();*/



import {
  OrderStatus,
  PaymentStatus,
} from "@prisma/client";

import { AppError } from "../errors/app-error.js";
import { getPaymentGateway } from "../integrations/payment/payment-gateway.factory.js";
import { paymentRepository } from "../repositories/payment.repository.js";

export class PaymentService {
  async createPixPayment(orderId: string) {
    const order = await paymentRepository.findOrderById(orderId);

    if (!order) {
      throw new AppError("Pedido não encontrado", 404);
    }

    if (order.status !== OrderStatus.PENDING) {
      throw new AppError(
        "Este pedido não está disponível para pagamento",
        409
      );
    }

    if (order.payment) {
      throw new AppError(
        "Este pedido já possui um pagamento registrado",
        409
      );
    }

    const gateway = getPaymentGateway();

    const gatewayPayment = await gateway.createPixPayment({
      amountInCents: order.total,
      orderId: order.id,
      customerName: order.customerName,
      customerEmail: order.customerEmail,
    });

    const paymentStatus = this.mapPaymentStatus(
      gatewayPayment.status
    );

    const orderStatus = this.mapOrderStatus(
      gatewayPayment.status
    );

    const provider =
      process.env.PAYMENT_PROVIDER?.trim().toLowerCase() ===
      "mock"
        ? "MOCK"
        : "JUNTOS_SE_FAZ";

    const payment = await paymentRepository.create(
      {
        orderId: order.id,
        amount: order.total,
        method: "PIX",
        provider,
        transactionId: gatewayPayment.id,
        pixCode: gatewayPayment.pix_code,
        status: paymentStatus,
        simulated: gatewayPayment.simulated,
      },
      orderStatus
    );

    return {
      payment,
      gateway: {
        environment: gatewayPayment.environment,
        simulated: gatewayPayment.simulated,
        pixCode: gatewayPayment.pix_code,
      },
    };
  }

  async getPaymentById(paymentId: string) {
    const payment =
      await paymentRepository.findPaymentById(paymentId);

    if (!payment) {
      throw new AppError("Pagamento não encontrado", 404);
    }

    return payment;
  }

  async cancelPayment(paymentId: string) {
    const payment =
      await paymentRepository.findPaymentById(paymentId);

    if (!payment) {
      throw new AppError("Pagamento não encontrado", 404);
    }

    if (payment.status !== PaymentStatus.PENDING) {
      throw new AppError(
        "Somente pagamentos pendentes podem ser cancelados",
        409
      );
    }

    if (!payment.transactionId) {
      throw new AppError(
        "Pagamento não possui identificação no gateway",
        409
      );
    }

    const gateway = getPaymentGateway();

    const gatewayResult = await gateway.cancelPayment(
      payment.transactionId
    );

    const updatedPayment =
      await paymentRepository.updateStatus(
        payment.id,
        PaymentStatus.CANCELLED,
        OrderStatus.CANCELLED
      );

    return {
      payment: updatedPayment,
      gateway: {
        environment: gatewayResult.environment,
        simulated: gatewayResult.simulated,
        status: gatewayResult.status,
      },
    };
  }

  private mapPaymentStatus(
    status: string
  ): PaymentStatus {
    switch (status) {
      case "approved":
        return PaymentStatus.APPROVED;

      case "declined":
        return PaymentStatus.DECLINED;

      case "failed":
        return PaymentStatus.FAILED;

      default:
        return PaymentStatus.PENDING;
    }
  }

  private mapOrderStatus(
    status: string
  ): OrderStatus {
    switch (status) {
      case "approved":
        return OrderStatus.PAID;

      case "declined":
      case "failed":
        return OrderStatus.PAYMENT_FAILED;

      default:
        return OrderStatus.PENDING;
    }
  }
}

export const paymentService = new PaymentService();
