
import { z } from "zod";

export const createOrderSchema = z.object({
  customerName: z.string().trim().min(2, "Nome deve ter pelo menos 2 caracteres"),
  customerEmail: z.string().trim().email("E-mail inválido"),
  customerPhone: z.string().trim().min(10, "Telefone inválido"),

  street: z.string().trim().min(2, "Rua é obrigatória"),
  number: z.string().trim().min(1, "Número é obrigatório"),
  complement: z.string().trim().optional(),
  neighborhood: z.string().trim().min(2, "Bairro é obrigatório"),
  city: z.string().trim().min(2, "Cidade é obrigatória"),
  state: z.string().trim().length(2, "Informe a sigla do estado"),
  postalCode: z.string().trim().min(8, "CEP inválido"),

  items: z.array(
    z.object({
      productId: z.string().uuid("ID do produto inválido"),
      quantity: z.number().int().positive("Quantidade deve ser positiva"),
    })
  ).min(1, "O pedido precisa ter pelo menos um produto"),
});

export type CreateOrderInput = z.infer<typeof createOrderSchema>;
