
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

export interface PaymentGateway {
  createPixPayment(
    input: CreateGatewayPaymentInput
  ): Promise<GatewayPaymentResponse>;

  cancelPayment(
    paymentId: string
  ): Promise<GatewayCancelResponse>;
}
