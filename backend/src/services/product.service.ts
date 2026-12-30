
import { productRepository } from "../repositories/product.repository.js";
import { AppError } from "../errors/app-error.js";
import type {
  CreateProductInput,
  UpdateProductInput,
} from "../validators/product.validator.js";

export class ProductService {
  async findAll() {
    return productRepository.findAll();
  }

  async findById(id: string) {
    const product = await productRepository.findById(id);

    if (!product || !product.active) {
      throw new AppError("Produto não encontrado", 404);
    }

    return product;
  }

  async create(data: CreateProductInput) {
    return productRepository.create(data);
  }

  async update(id: string, data: UpdateProductInput) {
    await this.findById(id);
    return productRepository.update(id, data);
  }

  async deactivate(id: string) {
    await this.findById(id);
    return productRepository.deactivate(id);
  }
}

export const productService = new ProductService();
