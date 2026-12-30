
# Arquitetura do Projeto

## Visão geral

O projeto utiliza uma arquitetura em camadas no backend, separando as responsabilidades de acesso HTTP, regras de negócio e persistência de dados.

## Tecnologias e responsabilidades

| Tecnologia | Responsabilidade |
|---|---|
| Express | Servidor HTTP e roteamento |
| TypeScript | Tipagem estática |
| Prisma | ORM e acesso ao banco |
| PostgreSQL | Persistência de dados |
| Zod | Validação de entradas |
| Swagger | Documentação da API |
| Docker | Ambiente de desenvolvimento |

## Organização do backend

### Config

Centraliza configurações e inicializações compartilhadas, como a conexão com o banco e a configuração do Swagger.

### Controllers

Recebem as requisições HTTP, acionam os serviços e definem as respostas.

### Services

Concentram as regras de negócio e coordenam as operações da aplicação.

### Repositories

Isolam o acesso aos dados e as operações realizadas pelo Prisma.

### Routes

Definem os endpoints e associam cada rota aos seus respectivos middlewares e controllers.

### Validators

Definem os schemas de validação das entradas utilizando Zod.

### Middlewares

Implementam funcionalidades transversais, como validação de requisições, tratamento de operações assíncronas e tratamento global de erros.

### Errors

Centralizam erros específicos da aplicação.

## Fluxo de uma requisição

```text
Cliente HTTP
     |
     v
Express Router
     |
     v
Middlewares
     |
     v
Controller
     |
     v
Service
     |
     v
Repository
     |
     v
Prisma ORM
     |
     v
PostgreSQL
```

A resposta retorna ao cliente pelo controller, seguindo o formato JSON definido pela API.

## Persistência de produtos

A entidade Product possui os seguintes campos:

| Campo | Tipo | Descrição |
|---|---|---|
| id | String | Identificador UUID |
| name | String | Nome do produto |
| description | String | Descrição |
| price | Int | Preço em centavos |
| active | Boolean | Situação do produto |
| createdAt | DateTime | Data de criação |
| updatedAt | DateTime | Data de atualização |

## Exclusão lógica

A operação DELETE não remove fisicamente o registro do banco de dados. Ela altera o campo `active` para `false`.

Isso preserva o histórico do registro e impede que produtos desativados apareçam na listagem padrão.
