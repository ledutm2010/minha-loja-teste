
import { Router } from "express";
import { productController } from "../controllers/product.controller.js";
import { validate } from "../middlewares/validate.js";
import { asyncHandler } from "../middlewares/async-handler.js";

import {
  createProductSchema,
  updateProductSchema,
} from "../validators/product.validator.js";

const router = Router();

router.get(
  "/",
  asyncHandler((req, res) => productController.findAll(req, res))
);

router.get(
  "/:id",
  asyncHandler((req, res) => productController.findById(req, res))
);

router.post(
  "/",
  validate(createProductSchema),
  asyncHandler((req, res) => productController.create(req, res))
);

router.put(
  "/:id",
  validate(updateProductSchema),
  asyncHandler((req, res) => productController.update(req, res))
);

router.delete(
  "/:id",
  asyncHandler((req, res) => productController.deactivate(req, res))
);

export default router;
