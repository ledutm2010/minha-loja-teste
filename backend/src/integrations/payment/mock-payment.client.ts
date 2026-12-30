
import { randomUUID } from "node:crypto";

import { AppError } from "../../errors/app-error.js";

import type {
  PaymentGateway,
  CreateGatewayPaymentInput,
  GatewayPaymentResponse,
  GatewayCancelResponse,
} from "./payment-gateway.interface.js";

export class MockPaymentClient implements PaymentGateway {
  private readonly environment = "mock";

  async createPixPayment(
    input: CreateGatewayPaymentInput
  ): Promise<GatewayPaymentResponse> {
    if (
      !Number.isInteger(input.amountInCents) ||
      input.amountInCents <= 0
    ) {
      throw new AppError("Valor do pagamento inválido", 400);
    }

    const paymentId = randomUUID();
    const createdAt = new Date().toISOString();

    return {
      id: `mock_${paymentId}`,
      status: "pending",
      amount: Number((input.amountInCents / 100).toFixed(2)),
      currency: "BRL",
      reference: input.orderId,
      method: "pix",
      environment: this.environment,
      simulated: true,
      pix_code: `MOCK_PIX_NOT_PAYABLE_${paymentId}`,
      created_at: createdAt,
    };
  }

  async cancelPayment(
    paymentId: string
  ): Promise<GatewayCancelResponse> {
    if (!paymentId.trim()) {
      throw new AppError("ID do pagamento inválido", 400);
    }

    if (!paymentId.startsWith("mock_")) {
      throw new AppError(
        "Pagamento não pertence ao gateway mock",
        400
      );
    }

    return {
      id: paymentId,
      status: "cancelled",
      environment: this.environment,
      simulated: true,
      created_at: new Date().toISOString(),
    };
  }
}

export const mockPaymentClient = new MockPaymentClient();
