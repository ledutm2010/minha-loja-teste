
import { Router } from "express";

import { paymentController } from "../controllers/payment.controller.js";
import { asyncHandler } from "../middlewares/async-handler.js";

const router = Router();

/**
 * @swagger
 * /api/orders/{id}/payments:
 *   post:
 *     summary: Cria um pagamento PIX para um pedido
 *     tags: [Payments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       201:
 *         description: Pagamento criado com sucesso
 *       400:
 *         description: ID inválido
 *       404:
 *         description: Pedido não encontrado
 *       409:
 *         description: Pedido indisponível ou pagamento já existente
 *       502:
 *         description: Erro de comunicação com o gateway
 *       503:
 *         description: Gateway não configurado
 */
router.post(
  "/orders/:id/payments",
  asyncHandler((req, res) =>
    paymentController.createPixPayment(req, res)
  )
);

/**
 * @swagger
 * /api/payments/{id}:
 *   get:
 *     summary: Consulta um pagamento
 *     tags: [Payments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Pagamento encontrado
 *       400:
 *         description: ID inválido
 *       404:
 *         description: Pagamento não encontrado
 */
router.get(
  "/payments/:id",
  asyncHandler((req, res) =>
    paymentController.getPaymentById(req, res)
  )
);

/**
 * @swagger
 * /api/payments/{id}/cancel:
 *   post:
 *     summary: Cancela um pagamento pendente
 *     tags: [Payments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Pagamento cancelado
 *       400:
 *         description: ID inválido
 *       404:
 *         description: Pagamento não encontrado
 *       409:
 *         description: Pagamento não está pendente
 *       502:
 *         description: Erro de comunicação com o gateway
 */
router.post(
  "/payments/:id/cancel",
  asyncHandler((req, res) =>
    paymentController.cancelPayment(req, res)
  )
);

export default router;
