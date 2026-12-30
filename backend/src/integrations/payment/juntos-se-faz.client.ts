/*import { AppError } from "../../errors/app-error.js";

export type GatewayPaymentStatus =
  | "pending"
  | "approved"
  | "declined"
  | "failed";

export interface CreateGatewayPaymentInput {
  amountInCents: number;
  orderId: string;
  customerName: string;
  customerEmail: string;
}

export interface GatewayPaymentResponse {
  id: string;
  status: GatewayPaymentStatus;
  amount?: number;
  currency?: string;
  reference?: string;
  method?: string;
  environment?: string;
  simulated: boolean;
  pix_code?: string;
  created_at?: string;
}

export interface GatewayCancelResponse {
  id: string;
  status: "cancelled";
  environment?: string;
  simulated: boolean;
  created_at?: string;
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isGatewayStatus(value: unknown): value is GatewayPaymentStatus {
  return (
    value === "pending" ||
    value === "approved" ||
    value === "declined" ||
    value === "failed"
  );
}

export class JuntosSeFazClient {
  private getConfiguration() {
    const baseUrl = process.env.PAYMENT_GATEWAY_BASE_URL;
    const token = process.env.PAYMENT_GATEWAY_TOKEN;

    if (!baseUrl || !token) {
      throw new AppError(
        "Gateway de pagamento não configurado",
        503
      );
    }

    return {
      baseUrl: baseUrl.replace(/\/+$/, ""),
      token,
    };
  }

  async createPixPayment(
    input: CreateGatewayPaymentInput
  ): Promise<GatewayPaymentResponse> {
    if (
      !Number.isInteger(input.amountInCents) ||
      input.amountInCents <= 0
    ) {
      throw new AppError("Valor do pagamento inválido", 400);
    }

    const { baseUrl, token } = this.getConfiguration();

    const payload = {
      amount: Number((input.amountInCents / 100).toFixed(2)),
      currency: "BRL",
      reference: input.orderId,
      order_id: input.orderId,
      method: "pix",
      name: input.customerName,
      email: input.customerEmail,
      description: `Pedido ${input.orderId}`,
    };

    let response: Response;

    try {
      response = await fetch(`${baseUrl}/payments`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(10000),
      });
    } catch {
      throw new AppError(
        "Não foi possível comunicar com o gateway de pagamento",
        502
      );
    }

    const result: unknown = await response.json().catch(() => null);

    if (!response.ok) {
      throw new AppError(
        "O gateway recusou a solicitação de pagamento",
        502
      );
    }

    if (
      !isObject(result) ||
      typeof result.id !== "string" ||
      !isGatewayStatus(result.status) ||
      typeof result.simulated !== "boolean"
    ) {
      throw new AppError(
        "Resposta inválida recebida do gateway",
        502
      );
    }

    return {
      id: result.id,
      status: result.status,
      amount:
        typeof result.amount === "number"
          ? result.amount
          : undefined,
      currency:
        typeof result.currency === "string"
          ? result.currency
          : undefined,
      reference:
        typeof result.reference === "string"
          ? result.reference
          : undefined,
      method:
        typeof result.method === "string"
          ? result.method
          : undefined,
      environment:
        typeof result.environment === "string"
          ? result.environment
          : undefined,
      simulated: result.simulated,
      pix_code:
        typeof result.pix_code === "string"
          ? result.pix_code
          : undefined,
      created_at:
        typeof result.created_at === "string"
          ? result.created_at
          : undefined,
    };
  }

  async cancelPayment(
    paymentId: string
  ): Promise<GatewayCancelResponse> {
    if (!paymentId.trim()) {
      throw new AppError("ID do pagamento inválido", 400);
    }

    const { baseUrl, token } = this.getConfiguration();

    let response: Response;

    try {
      response = await fetch(
        `${baseUrl}/payments/${encodeURIComponent(paymentId)}/cancel`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            reason: "Cancelamento solicitado pela aplicação",
          }),
          signal: AbortSignal.timeout(10000),
        }
      );
    } catch {
      throw new AppError(
        "Não foi possível comunicar com o gateway para cancelar o pagamento",
        502
      );
    }

    const result: unknown = await response.json().catch(() => null);

    if (!response.ok) {
      throw new AppError(
        "O gateway recusou o cancelamento do pagamento",
        502
      );
    }

    if (
      !isObject(result) ||
      typeof result.id !== "string" ||
      result.status !== "cancelled" ||
      typeof result.simulated !== "boolean"
    ) {
      throw new AppError(
        "Resposta inválida recebida ao cancelar o pagamento",
        502
      );
    }

    return {
      id: result.id,
      status: "cancelled",
      environment:
        typeof result.environment === "string"
          ? result.environment
          : undefined,
      simulated: result.simulated,
      created_at:
        typeof result.created_at === "string"
          ? result.created_at
          : undefined,
    };
  }
}

export const juntosSeFazClient = new JuntosSeFazClient();*/


import { AppError } from "../../errors/app-error.js";

import type {
  PaymentGateway,
  GatewayPaymentStatus,
  CreateGatewayPaymentInput,
  GatewayPaymentResponse,
  GatewayCancelResponse,
} from "./payment-gateway.interface.js";

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isGatewayStatus(value: unknown): value is GatewayPaymentStatus {
  return (
    value === "pending" ||
    value === "approved" ||
    value === "declined" ||
    value === "failed"
  );
}

export class JuntosSeFazClient implements PaymentGateway {
  private getConfiguration() {
    const baseUrl = process.env.PAYMENT_GATEWAY_BASE_URL;
    const token = process.env.PAYMENT_GATEWAY_TOKEN;

    if (!baseUrl || !token) {
      throw new AppError(
        "Gateway de pagamento não configurado",
        503
      );
    }

    return {
      baseUrl: baseUrl.replace(/\/+$/, ""),
      token,
    };
  }

  async createPixPayment(
    input: CreateGatewayPaymentInput
  ): Promise<GatewayPaymentResponse> {
    if (
      !Number.isInteger(input.amountInCents) ||
      input.amountInCents <= 0
    ) {
      throw new AppError("Valor do pagamento inválido", 400);
    }

    const { baseUrl, token } = this.getConfiguration();

    const payload = {
      amount: Number((input.amountInCents / 100).toFixed(2)),
      currency: "BRL",
      reference: input.orderId,
      order_id: input.orderId,
      method: "pix",
      name: input.customerName,
      email: input.customerEmail,
      description: `Pedido ${input.orderId}`,
    };

    let response: Response;

    try {
      response = await fetch(`${baseUrl}/payments`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(10000),
      });
    } catch {
      throw new AppError(
        "Não foi possível comunicar com o gateway de pagamento",
        502
      );
    }

    const result: unknown = await response.json().catch(() => null);

    if (!response.ok) {
      throw new AppError(
        "O gateway recusou a solicitação de pagamento",
        502
      );
    }

    if (
      !isObject(result) ||
      typeof result.id !== "string" ||
      !isGatewayStatus(result.status) ||
      typeof result.simulated !== "boolean"
    ) {
      throw new AppError(
        "Resposta inválida recebida do gateway",
        502
      );
    }

    return {
      id: result.id,
      status: result.status,
      amount:
        typeof result.amount === "number"
          ? result.amount
          : undefined,
      currency:
        typeof result.currency === "string"
          ? result.currency
          : undefined,
      reference:
        typeof result.reference === "string"
          ? result.reference
          : undefined,
      method:
        typeof result.method === "string"
          ? result.method
          : undefined,
      environment:
        typeof result.environment === "string"
          ? result.environment
          : undefined,
      simulated: result.simulated,
      pix_code:
        typeof result.pix_code === "string"
          ? result.pix_code
          : undefined,
      created_at:
        typeof result.created_at === "string"
          ? result.created_at
          : undefined,
    };
  }

  async cancelPayment(
    paymentId: string
  ): Promise<GatewayCancelResponse> {
    if (!paymentId.trim()) {
      throw new AppError("ID do pagamento inválido", 400);
    }

    const { baseUrl, token } = this.getConfiguration();

    let response: Response;

    try {
      response = await fetch(
        `${baseUrl}/payments/${encodeURIComponent(paymentId)}/cancel`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            reason: "Cancelamento solicitado pela aplicação",
          }),
          signal: AbortSignal.timeout(10000),
        }
      );
    } catch {
      throw new AppError(
        "Não foi possível comunicar com o gateway para cancelar o pagamento",
        502
      );
    }

    const result: unknown = await response.json().catch(() => null);

    if (!response.ok) {
      throw new AppError(
        "O gateway recusou o cancelamento do pagamento",
        502
      );
    }

    if (
      !isObject(result) ||
      typeof result.id !== "string" ||
      result.status !== "cancelled" ||
      typeof result.simulated !== "boolean"
    ) {
      throw new AppError(
        "Resposta inválida recebida ao cancelar o pagamento",
        502
      );
    }

    return {
      id: result.id,
      status: "cancelled",
      environment:
        typeof result.environment === "string"
          ? result.environment
          : undefined,
      simulated: result.simulated,
      created_at:
        typeof result.created_at === "string"
          ? result.created_at
          : undefined,
    };
  }
}

export const juntosSeFazClient = new JuntosSeFazClient();
