# 🏋️ App Fitness - Backend

<p align="center">
  <img src="https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white" alt="NestJS"/>
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"/>
  <img src="https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL"/>
  <img src="https://img.shields.io/badge/TypeORM-FE0803?style=for-the-badge&logo=typeorm&logoColor=white" alt="TypeORM"/>
</p>

## 📋 Sobre o Projeto

API Backend desenvolvida para um aplicativo de fitness, criado durante o **Bootcamp Fullstack da Generation Brasil**. Nesta etapa inicial do projeto, foi implementada a entidade **Usuário** com um CRUD completo, seguindo as melhores práticas de desenvolvimento com NestJS.

O objetivo principal é permitir o gerenciamento de usuários do aplicativo fitness, armazenando informações essenciais como nome, idade, peso e altura.

---

## 👥 Equipe de Desenvolvimento

| Nome               | Papel         |
| ------------------ | ------------- |
| **Mamadou Diagne** | Product Owner |
| **Nicolas Donada** | Tester        |
| **Ana Silva**      | Developer     |
| **Andrey Rosa**    | Developer     |
| **Marcos Rosa**    | Developer     |
| **Aiyra Johann**   | Developer     |
| **Nathália Lima**  | Developer     |

---

## 🚀 Tecnologias Utilizadas

- **[NestJS](https://nestjs.com/)** - Framework Node.js para construção de aplicações server-side eficientes e escaláveis
- **[TypeScript](https://www.typescriptlang.org/)** - Superset JavaScript com tipagem estática
- **[TypeORM](https://typeorm.io/)** - ORM para TypeScript e JavaScript
- **[MySQL](https://www.mysql.com/)** - Sistema de gerenciamento de banco de dados relacional
- **[class-validator](https://github.com/typestack/class-validator)** - Validação de dados baseada em decorators
- **[class-transformer](https://github.com/typestack/class-transformer)** - Transformação de objetos

---

## 📁 Estrutura do Projeto

```
app-fitness-backend/
├── src/
│   ├── usuario/
│   │   ├── controller/
│   │   │   └── usuario.controller.ts    # Controlador com os endpoints
│   │   ├── entities/
│   │   │   └── usuario.entity.ts        # Entidade do usuário
│   │   ├── services/
│   │   │   └── usuario.service.ts       # Lógica de negócio
│   │   └── usuario.module.ts            # Módulo do usuário
│   ├── app.module.ts                    # Módulo principal da aplicação
│   └── main.ts                          # Ponto de entrada da aplicação
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🗃️ Modelo de Dados

### Entidade: Usuario

| Campo    | Tipo   | Descrição                         | Validação                        |
| -------- | ------ | --------------------------------- | -------------------------------- |
| `id`     | number | Identificador único (auto-gerado) | Primary Key                      |
| `nome`   | string | Nome do usuário                   | Obrigatório, máx. 100 caracteres |
| `idade`  | number | Idade do usuário                  | Obrigatório                      |
| `peso`   | number | Peso do usuário (kg)              | Obrigatório                      |
| `altura` | number | Altura do usuário (cm)            | Obrigatório                      |

---

## 🔌 Endpoints da API

A API está disponível na porta **4000** por padrão.

**Base URL:** `http://localhost:4000`

### Usuários (`/usuarios`)

| Método   | Endpoint               | Descrição                   | Status Code    |
| -------- | ---------------------- | --------------------------- | -------------- |
| `GET`    | `/usuarios`            | Listar todos os usuários    | 200 OK         |
| `GET`    | `/usuarios/:id`        | Buscar usuário por ID       | 200 OK         |
| `GET`    | `/usuarios/nome/:nome` | Buscar usuários por nome    | 200 OK         |
| `POST`   | `/usuarios`            | Criar novo usuário          | 201 Created    |
| `PUT`    | `/usuarios`            | Atualizar usuário existente | 200 OK         |
| `DELETE` | `/usuarios/:id`        | Deletar usuário por ID      | 204 No Content |

---

### 📖 Detalhamento dos Endpoints

#### 1. Listar Todos os Usuários

```http
GET /usuarios
```

**Resposta de Sucesso (200 OK):**

```json
[
  {
    "id": 1,
    "nome": "João Silva",
    "idade": 25,
    "peso": 75,
    "altura": 180
  },
  {
    "id": 2,
    "nome": "Maria Santos",
    "idade": 30,
    "peso": 60,
    "altura": 165
  }
]
```

---

#### 2. Buscar Usuário por ID

```http
GET /usuarios/:id
```

**Parâmetros de Rota:**
| Parâmetro | Tipo | Descrição |
|-----------|------|-----------|
| `id` | number | ID do usuário |

**Resposta de Sucesso (200 OK):**

```json
{
  "id": 1,
  "nome": "João Silva",
  "idade": 25,
  "peso": 75,
  "altura": 180
}
```

**Resposta de Erro (404 Not Found):**

```json
{
  "statusCode": 404,
  "message": "Usuário não encontrado"
}
```

---

#### 3. Buscar Usuários por Nome

```http
GET /usuarios/nome/:nome
```

**Parâmetros de Rota:**
| Parâmetro | Tipo | Descrição |
|-----------|------|-----------|
| `nome` | string | Nome (ou parte do nome) do usuário |

**Resposta de Sucesso (200 OK):**

```json
[
  {
    "id": 1,
    "nome": "João Silva",
    "idade": 25,
    "peso": 75,
    "altura": 180
  }
]
```

---

#### 4. Criar Novo Usuário

```http
POST /usuarios
```

**Corpo da Requisição:**

```json
{
  "nome": "João Silva",
  "idade": 25,
  "peso": 75,
  "altura": 180
}
```

**Resposta de Sucesso (201 Created):**

```json
{
  "id": 1,
  "nome": "João Silva",
  "idade": 25,
  "peso": 75,
  "altura": 180
}
```

---

#### 5. Atualizar Usuário

```http
PUT /usuarios
```

**Corpo da Requisição:**

```json
{
  "id": 1,
  "nome": "João Silva Atualizado",
  "idade": 26,
  "peso": 78,
  "altura": 180
}
```

**Resposta de Sucesso (200 OK):**

```json
{
  "id": 1,
  "nome": "João Silva Atualizado",
  "idade": 26,
  "peso": 78,
  "altura": 180
}
```

**Resposta de Erro (404 Not Found):**

```json
{
  "statusCode": 404,
  "message": "Usuário não encontrado"
}
```

---

#### 6. Deletar Usuário

```http
DELETE /usuarios/:id
```

**Parâmetros de Rota:**
| Parâmetro | Tipo | Descrição |
|-----------|------|-----------|
| `id` | number | ID do usuário |

**Resposta de Sucesso:** `204 No Content`

**Resposta de Erro (404 Not Found):**

```json
{
  "statusCode": 404,
  "message": "Usuário não encontrado"
}
```

---

## ⚙️ Instalação e Configuração

### Pré-requisitos

- **Node.js** (versão 18 ou superior)
- **npm** ou **yarn**
- **MySQL** (versão 8.0 ou superior)

### 1. Clone o Repositório

```bash
git clone https://github.com/Grupo-03-Turma-JavaScript-10/app-fitness-backend.git
cd app-fitness-backend
```

### 2. Instale as Dependências

```bash
npm install
```

### 3. Configure o Banco de Dados

Crie o banco de dados MySQL:

```sql
CREATE DATABASE db_app_fitness;
```

> **Nota:** A configuração padrão do banco de dados está em `src/app.module.ts`. Ajuste as credenciais conforme necessário:
>
> - **Host:** localhost
> - **Porta:** 3306
> - **Usuário:** root
> - **Senha:** root
> - **Database:** db_app_fitness

### 4. Execute a Aplicação

**Modo de Desenvolvimento:**

```bash
npm run start:dev
```

**Modo de Produção:**

```bash
npm run build
npm run start:prod
```

A aplicação estará disponível em: `http://localhost:4000`

---

## 📦 Dependências do Projeto

### Dependências de Produção

```bash
npm install --save @nestjs/typeorm typeorm mysql2
npm install --save class-validator class-transformer
```

| Pacote                     | Versão  | Descrição                             |
| -------------------------- | ------- | ------------------------------------- |
| `@nestjs/common`           | ^11.0.1 | Módulos e decorators comuns do NestJS |
| `@nestjs/core`             | ^11.0.1 | Core do framework NestJS              |
| `@nestjs/platform-express` | ^11.0.1 | Adaptador Express para NestJS         |
| `@nestjs/typeorm`          | ^11.0.0 | Integração TypeORM com NestJS         |
| `typeorm`                  | ^0.3.28 | ORM para TypeScript                   |
| `mysql2`                   | ^3.15.3 | Driver MySQL para Node.js             |
| `class-validator`          | ^0.14.3 | Validação de dados com decorators     |
| `class-transformer`        | ^0.5.1  | Transformação de objetos              |
| `reflect-metadata`         | ^0.2.2  | Polyfill para Metadata Reflection API |
| `rxjs`                     | ^7.8.1  | Biblioteca para programação reativa   |

---

## 🧪 Scripts Disponíveis

| Script        | Comando               | Descrição                                      |
| ------------- | --------------------- | ---------------------------------------------- |
| `start`       | `npm run start`       | Inicia a aplicação                             |
| `start:dev`   | `npm run start:dev`   | Inicia em modo de desenvolvimento (hot-reload) |
| `start:debug` | `npm run start:debug` | Inicia em modo debug                           |
| `start:prod`  | `npm run start:prod`  | Inicia em modo de produção                     |
| `build`       | `npm run build`       | Compila o projeto                              |
| `lint`        | `npm run lint`        | Executa o linter (ESLint)                      |
| `test`        | `npm run test`        | Executa os testes                              |
| `format`      | `npm run format`      | Formata o código (Prettier)                    |

---

## 🔍 Testando a API

Você pode testar os endpoints utilizando ferramentas como:

- **[Insomnia](https://insomnia.rest/)**
- **[Postman](https://www.postman.com/)**
- **[Thunder Client](https://www.thunderclient.com/)** (extensão VS Code)

### Exemplo de Requisição com cURL

**Criar um usuário:**

```bash
curl -X POST http://localhost:4000/usuarios \
  -H "Content-Type: application/json" \
  -d '{"nome": "João Silva", "idade": 25, "peso": 75, "altura": 180}'
```

**Listar todos os usuários:**

```bash
curl http://localhost:4000/usuarios
```

---

## 📚 Referências

- [Documentação Oficial NestJS](https://docs.nestjs.com/)
- [Documentação TypeORM](https://typeorm.io/)
- [Generation Brasil](https://brazil.generation.org/)

---

## 📝 Licença

Este projeto foi desenvolvido para fins educacionais durante o Bootcamp Fullstack da Generation Brasil.

---

<p align="center">
  Desenvolvido com 💚 pelo <strong> Grupo 3</strong> - Generation Brasil
</p>
