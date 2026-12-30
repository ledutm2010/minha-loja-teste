
import { prisma } from "../config/database.js";
import type {
  CreateProductInput,
  UpdateProductInput,
} from "../validators/product.validator.js";

export class ProductRepository {
  findAll() {
    return prisma.product.findMany({
      where: { active: true },
      orderBy: { createdAt: "desc" },
    });
  }

  findById(id: string) {
    return prisma.product.findUnique({
      where: { id },
    });
  }

  create(data: CreateProductInput) {
    return prisma.product.create({
      data,
    });
  }

  update(id: string, data: UpdateProductInput) {
    return prisma.product.update({
      where: { id },
      data,
    });
  }

  deactivate(id: string) {
    return prisma.product.update({
      where: { id },
      data: { active: false },
    });
  }
}

export const productRepository = new ProductRepository();
