# Biblioteca Digital API

API REST desenvolvida em NestJS com Prisma + PostgreSQL para gerenciar uma biblioteca digital.

## Configuração

1. Configure as variáveis de ambiente no arquivo `.env`:

```env
DATABASE_URL="postgresql://postgres:password@localhost:5434/biblioteca_digital?schema=public"
```

2. Execute as migrations:

```bash
npx prisma migrate dev
```

3. Inicie a aplicação:

```bash
npm run start:dev
```

A API estará disponível em `http://localhost:3000`

## Endpoints

### Books

#### POST /books

Cadastrar novo livro.

**Body:**

```json
{
  "title": "1984",
  "author": "George Orwell",
  "publishedYear": 1949
}
```

#### GET /books

Listar livros com filtros opcionais.

**Query Parameters:**

- `status`: Filtrar por status (AVAILABLE ou BORROWED)
- `search`: Buscar por título

**Exemplos:**

- `GET /books` - Lista todos os livros
- `GET /books?status=AVAILABLE` - Lista apenas livros disponíveis
- `GET /books?search=1984` - Busca livros pelo título

#### GET /books/:id

Obter detalhes de um livro específico.

#### PATCH /books/:id/status

Atualizar status do livro.

**Body:**

```json
{
  "status": "BORROWED"
}
```

### Users

#### POST /users

Cadastrar usuário.

**Body:**

```json
{
  "name": "João Silva",
  "email": "joao@email.com"
}
```

#### GET /users

Listar todos os usuários.

#### GET /users/:id

Obter detalhes de um usuário específico.

### Loans

#### POST /loans

Registrar um empréstimo.

**Body:**

```json
{
  "bookId": 1,
  "userId": 1
}
```

#### GET /loans

Listar todos os empréstimos.

#### GET /loans/:id

Obter detalhes de um empréstimo específico.

#### PATCH /loans/:id/return

Marcar devolução de um livro.

## Validações e Regras de Negócio

- Não é possível emprestar um livro que já está emprestado (status BORROWED)
- Email dos usuários deve ser único
- Quando um livro é emprestado, seu status automaticamente muda para BORROWED
- Quando um livro é devolvido, seu status automaticamente volta para AVAILABLE
- Não é possível devolver um livro que já foi devolvido

## Estrutura do Banco de Dados

### Book

- id: Identificador único
- title: Título do livro
- author: Autor do livro
- publishedYear: Ano de publicação
- status: Status do livro (AVAILABLE ou BORROWED)

### User

- id: Identificador único
- name: Nome do usuário
- email: Email do usuário (único)

### Loan

- id: Identificador único
- bookId: ID do livro emprestado
- userId: ID do usuário que emprestou
- loanDate: Data do empréstimo
- returnDate: Data da devolução (null se ainda não devolvido)

## Exemplos de Uso

### 1. Cadastrar um livro

```bash
curl -X POST http://localhost:3000/books \
  -H "Content-Type: application/json" \
  -d '{"title": "1984", "author": "George Orwell", "publishedYear": 1949}'
```

### 2. Cadastrar um usuário

```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name": "João Silva", "email": "joao@email.com"}'
```

### 3. Realizar um empréstimo

```bash
curl -X POST http://localhost:3000/loans \
  -H "Content-Type: application/json" \
  -d '{"bookId": 1, "userId": 1}'
```

### 4. Devolver um livro

```bash
curl -X PATCH http://localhost:3000/loans/1/return
```

### 5. Listar livros disponíveis

```bash
curl http://localhost:3000/books?status=AVAILABLE
```
