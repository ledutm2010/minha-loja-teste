
import type { Request, Response } from "express";
import { productService } from "../services/product.service.js";

export class ProductController {
  async findAll(_req: Request, res: Response) {
    const products = await productService.findAll();

    return res.status(200).json({
      success: true,
      data: products,
    });
  }

  async findById(req: Request, res: Response) {
    const id = String(req.params.id);
    const product = await productService.findById(id);

    return res.status(200).json({
      success: true,
      data: product,
    });
  }

  async create(req: Request, res: Response) {
    const product = await productService.create(req.body);

    return res.status(201).json({
      success: true,
      message: "Produto cadastrado com sucesso",
      data: product,
    });
  }

  async update(req: Request, res: Response) {
    const id = String(req.params.id);
    const product = await productService.update(id, req.body);

    return res.status(200).json({
      success: true,
      message: "Produto atualizado com sucesso",
      data: product,
    });
  }

  async deactivate(req: Request, res: Response) {
    const id = String(req.params.id);
    await productService.deactivate(id);

    return res.status(200).json({
      success: true,
      message: "Produto desativado com sucesso",
    });
  }
}

export const productController = new ProductController();
