
# Minha Loja

O projeto tem como objetivo implementar um fluxo de comércio eletrônico, contemplando gerenciamento de produtos, pedidos, checkout, integração de pagamento e acompanhamento de transações.

## Tecnologias

### Backend
- Node.js
- TypeScript
- Express
- PostgreSQL
- Prisma ORM
- Zod
- Swagger / OpenAPI
- Docker Compose

### Frontend
- React
- TypeScript

## Estrutura do projeto

```text
minha-loja-teste/
├── backend/
│   ├── prisma/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── errors/
│   │   ├── middlewares/
│   │   ├── repositories/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── validators/
│   │   └── server.ts
│   ├── .env.example
│   └── package.json
├── frontend/
├── docs/
├── docker-compose.yml
└── README.md
```

## Pré-requisitos

- Node.js 22 ou superior
- npm
- Docker e Docker Compose
- Git

## Configuração do ambiente

Clone o repositório:

```bash
git clone https://github.com/ledutm2010/minha-loja-teste.git
cd minha-loja-teste
```

Inicie o PostgreSQL:

```bash
docker compose up -d
```

Entre na pasta do backend:

```bash
cd backend
```

Instale as dependências:

```bash
npm install
```

Crie seu arquivo de ambiente a partir do modelo:

```bash
cp .env.example .env
```

No Windows PowerShell, também é possível utilizar:

```powershell
Copy-Item .env.example .env
```

Confira se as variáveis do `.env` correspondem à configuração do PostgreSQL do Docker Compose.

## Banco de dados

Execute as migrações do Prisma:

```bash
npx prisma migrate deploy
```

Gere o Prisma Client:

```bash
npx prisma generate
```

## Executando o backend

Modo de desenvolvimento:

```bash
npm run dev
```

Verificação de tipos:

```bash
npm run typecheck
```

Build de produção:

```bash
npm run build
```

Execução da versão compilada:

```bash
npm start
```

## Endpoints disponíveis

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/api/health` | Verifica a saúde da aplicação e conexão com o banco |
| GET | `/api/products` | Lista produtos ativos |
| GET | `/api/products/:id` | Consulta um produto |
| POST | `/api/products` | Cadastra um produto |
| PUT | `/api/products/:id` | Atualiza um produto |
| DELETE | `/api/products/:id` | Desativa um produto |

## Documentação da API

Com o backend em execução, acesse:

http://localhost:3000/api-docs

A interface Swagger permite consultar os endpoints, visualizar os formatos de requisição e executar chamadas HTTP.

## Regras de negócio atuais

- Produtos possuem identificadores UUID.
- Os preços são armazenados em centavos.
- Apenas produtos ativos são retornados na listagem.
- A exclusão de produtos é lógica: o registro permanece no banco, mas fica inativo.
- Os dados de entrada são validados utilizando Zod.

## Status do desenvolvimento

- [x] Estrutura inicial do monorepo
- [x] Ambiente PostgreSQL com Docker Compose
- [x] Configuração do Prisma ORM
- [x] Modelagem inicial de produtos
- [x] CRUD de produtos
- [x] Validação de dados
- [x] Tratamento global de erros
- [x] Endpoint de saúde da aplicação
- [x] Documentação Swagger/OpenAPI

As funcionalidades de frontend, pedidos, checkout e integração de pagamento serão documentadas conforme forem implementadas.
```
