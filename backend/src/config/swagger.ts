
import swaggerJsdoc from "swagger-jsdoc";

const swaggerOptions: swaggerJsdoc.Options = {
  definition: {
    openapi: "3.0.3",
    info: {
      title: "Minha Loja API",
      version: "1.0.0",
      description:
        "API REST para gerenciamento de produtos de uma loja virtual.",
    },
    servers: [
      {
        url: "http://localhost:3000",
        description: "Ambiente local",
      },
    ],
    components: {
      schemas: {
        Product: {
          type: "object",
          properties: {
            id: {
              type: "string",
              format: "uuid",
              example: "550e8400-e29b-41d4-a716-446655440000",
            },
            name: {
              type: "string",
              example: "Teclado mecânico",
            },
            description: {
              type: "string",
              example: "Teclado mecânico com iluminação RGB",
            },
            price: {
              type: "integer",
              description: "Preço em centavos.",
              example: 19990,
            },
            active: {
              type: "boolean",
              example: true,
            },
            createdAt: {
              type: "string",
              format: "date-time",
            },
            updatedAt: {
              type: "string",
              format: "date-time",
            },
          },
        },

        CreateProductInput: {
          type: "object",
          required: ["name", "description", "price"],
          properties: {
            name: {
              type: "string",
              minLength: 2,
              example: "Teclado mecânico",
            },
            description: {
              type: "string",
              minLength: 1,
              example: "Teclado mecânico com iluminação RGB",
            },
            price: {
              type: "integer",
              minimum: 1,
              description: "Preço em centavos.",
              example: 19990,
            },
          },
        },

        UpdateProductInput: {
          type: "object",
          minProperties: 1,
          properties: {
            name: {
              type: "string",
              minLength: 2,
              example: "Teclado mecânico RGB",
            },
            description: {
              type: "string",
              minLength: 1,
              example: "Teclado mecânico atualizado",
            },
            price: {
              type: "integer",
              minimum: 1,
              example: 21990,
            },
          },
        },

        ProductResponse: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              example: true,
            },
            data: {
              $ref: "#/components/schemas/Product",
            },
          },
        },

        ProductListResponse: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              example: true,
            },
            data: {
              type: "array",
              items: {
                $ref: "#/components/schemas/Product",
              },
            },
          },
        },

        MessageResponse: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              example: true,
            },
            message: {
              type: "string",
              example: "Produto cadastrado com sucesso",
            },
            data: {
              $ref: "#/components/schemas/Product",
            },
          },
        },

        ApiError: {
          type: "object",
          properties: {
            success: {
              type: "boolean",
              example: false,
            },
            message: {
              type: "string",
              example: "Produto não encontrado",
            },
          },
        },
      },
    },
  },
  apis: ["./src/routes/*.ts"],
};

export const swaggerSpec = swaggerJsdoc(swaggerOptions);
