# 📚 Biblioteca Digital API

API REST desenvolvida em NestJS com Prisma + PostgreSQL para gerenciar uma biblioteca digital.

## 🚀 Tecnologias

- **NestJS 8** - Framework Node.js para aplicações escaláveis
- **Prisma 3.15.2** - ORM moderno para TypeScript
- **PostgreSQL** - Banco de dados relacional
- **Swagger/OpenAPI** - Documentação automática da API
- **TypeScript** - Linguagem com tipagem estática
- **Class Validator** - Validação de dados

## 📋 Funcionalidades

### 📖 Livros

- ✅ Cadastrar livros com título, autor e ano de publicação
- ✅ Listar livros com filtros por status e busca por título
- ✅ Visualizar detalhes de um livro específico
- ✅ Atualizar status do livro (AVAILABLE/BORROWED)

### 👥 Usuários

- ✅ Cadastrar usuários com nome e email único
- ✅ Listar todos os usuários
- ✅ Visualizar detalhes de um usuário específico

### 📑 Empréstimos

- ✅ Registrar empréstimos (associar usuário a livro)
- ✅ Listar todos os empréstimos
- ✅ Marcar devolução de livros
- ✅ Controle automático de status dos livros

## 🛠️ Configuração e Instalação

### Pré-requisitos

- Node.js 14+
- PostgreSQL
- npm ou yarn

### 1. Clone e instale dependências

```bash
git clone <repo-url>
cd bibliotecaDigital
npm install
```

### 2. Configure o banco de dados

Crie um arquivo `.env` na raiz do projeto:

```env
DATABASE_URL="postgresql://usuario:senha@localhost:5432/biblioteca_digital?schema=public"
```

### 3. Execute as migrations

```bash
npx prisma migrate dev
```

### 4. Inicie a aplicação

```bash
# Modo desenvolvimento
npm run start:dev

# Modo produção
npm run build
npm run start
```

## 📚 Documentação da API

### Swagger/OpenAPI

A documentação interativa está disponível em:

- **Interface Web**: http://localhost:3000/api
- **JSON Schema**: http://localhost:3000/api-json

### Endpoints Principais

#### 📖 Books

- `POST /books` - Cadastrar livro
- `GET /books` - Listar livros (com filtros)
- `GET /books/:id` - Obter livro específico
- `PATCH /books/:id/status` - Atualizar status

#### 👥 Users

- `POST /users` - Cadastrar usuário
- `GET /users` - Listar usuários
- `GET /users/:id` - Obter usuário específico

#### 📑 Loans

- `POST /loans` - Registrar empréstimo
- `GET /loans` - Listar empréstimos
- `GET /loans/:id` - Obter empréstimo específico
- `PATCH /loans/:id/return` - Marcar devolução

## 🔧 Exemplos de Uso

### Cadastrar um livro

```bash
curl -X POST http://localhost:3000/books \\
  -H "Content-Type: application/json" \\
  -d '{
    "title": "1984",
    "author": "George Orwell",
    "publishedYear": 1949
  }'
```

### Buscar livros disponíveis

```bash
curl "http://localhost:3000/books?status=AVAILABLE"
```

### Registrar empréstimo

```bash
curl -X POST http://localhost:3000/loans \\
  -H "Content-Type: application/json" \\
  -d '{
    "bookId": 1,
    "userId": 1
  }'
```

## 🗄️ Estrutura do Banco

### Book

```typescript
{
  id: number;
  title: string;
  author: string;
  publishedYear: number;
  status: 'AVAILABLE' | 'BORROWED';
  createdAt: Date;
  updatedAt: Date;
}
```

### User

```typescript
{
  id: number;
  name: string;
  email: string(unique);
  createdAt: Date;
  updatedAt: Date;
}
```

### Loan

```typescript
{
  id: number;
  bookId: number;
  userId: number;
  loanDate: Date;
  returnDate: Date | null;
  createdAt: Date;
  updatedAt: Date;
}
```

## ⚡ Regras de Negócio

- 🚫 Não é possível emprestar livro já emprestado
- 📧 Email de usuário deve ser único
- 🔄 Status do livro muda automaticamente nos empréstimos/devoluções
- ✅ Validação completa de dados de entrada
- 🛡️ Tratamento adequado de erros

## 🧪 Scripts Disponíveis

```bash
npm run start         # Iniciar em produção
npm run start:dev     # Iniciar em desenvolvimento
npm run build         # Compilar aplicação
npm run test          # Executar testes
npm run lint          # Verificar código
npm run format        # Formatar código
```

## 📄 Licença

Este projeto está sob a licença MIT.

---

🎯 **Acesse a documentação interativa**: http://localhost:3000/api
