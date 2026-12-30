
import { Router } from "express";
import { orderController } from "../controllers/order.controller.js";
import { validate } from "../middlewares/validate.js";
import { asyncHandler } from "../middlewares/async-handler.js";
import { createOrderSchema } from "../validators/order.validator.js";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Orders
 *   description: Gerenciamento de pedidos
 */

/**
 * @swagger
 * /api/orders:
 *   post:
 *     summary: Cria um pedido
 *     tags: [Orders]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       201:
 *         description: Pedido criado
 *       400:
 *         description: Dados inválidos ou produtos indisponíveis
 */
router.post(
  "/",
  validate(createOrderSchema),
  asyncHandler((req, res) => orderController.create(req, res))
);

/**
 * @swagger
 * /api/orders:
 *   get:
 *     summary: Lista pedidos com paginação
 *     tags: [Orders]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           minimum: 1
 *           default: 1
 *         description: Número da página
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           minimum: 1
 *           maximum: 100
 *           default: 10
 *         description: Quantidade de pedidos por página
 *     responses:
 *       200:
 *         description: Lista de pedidos retornada
 *       400:
 *         description: Parâmetros de paginação inválidos
 */
router.get(
  "/",
  asyncHandler((req, res) => orderController.findAll(req, res))
);

/**
 * @swagger
 * /api/orders/{id}:
 *   get:
 *     summary: Consulta um pedido
 *     tags: [Orders]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Pedido encontrado
 *       404:
 *         description: Pedido não encontrado
 */
router.get(
  "/:id",
  asyncHandler((req, res) => orderController.findById(req, res))
);

export default router;
