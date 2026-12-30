
import { AppError } from "../../errors/app-error.js";

import type { PaymentGateway } from "./payment-gateway.interface.js";

import { mockPaymentClient } from "./mock-payment.client.js";
import { juntosSeFazClient } from "./juntos-se-faz.client.js";

export function getPaymentGateway(): PaymentGateway {
  const provider = process.env.PAYMENT_PROVIDER?.trim().toLowerCase();

  switch (provider) {
    case "mock":
      return mockPaymentClient;

    case "juntos_se_faz":
      return juntosSeFazClient;

    default:
      throw new AppError(
        "Provedor de pagamento não configurado ou inválido",
        503
      );
  }
}
