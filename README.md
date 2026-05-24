# CardHolder API

API para gerenciar cartões de crédito/débito com funcionalidades de listagem, bloqueio e desbloqueio. Dados são armazenados em memória apenas para prova de conceito de app mobile

## Descrição

Uma API REST simples construída com [Express.js](https://expressjs.com) que permite gerenciar uma coleção de cartões de pagamento. Você pode listar todos os cartões, adicionar novos cartões, bloquear e desbloquear cartões conforme necessário.

## Recursos

- ✅ Listar todos os cartões
- ✅ Adicionar novo cartão
- ✅ Bloquear cartão
- ✅ Desbloquear cartão

## Instalação

### Pré-requisitos
- Node.js (v14 ou superior)
- npm ou yarn

### Passos

1. Clone o repositório:
```bash
git clone https://github.com/fesuzuki/CardHolder.git
cd CardHolder
```

2. Instale as dependências:
```bash
npm install
# ou
yarn install
```

## Como Usar

### Executar localmente

```bash
npm start
# ou
node app.js
```

A API estará disponível em `http://localhost:3001`

## Endpoints

### 1. Listar Cartões
```
GET /cards
```
Retorna lista de todos os cartões cadastrados.

**Resposta:**
```json
[
  {
    "id": 1,
    "nomeTitular": "João Silva",
    "finalNumero": "1234",
    "bandeira": "Visa",
    "validade": "12/25",
    "limite": 5000,
    "template": "classic",
    "bloqueado": false
  }
]
```

### 2. Adicionar Cartão
```
POST /cards
```

**Body:**
```json
{
  "id": 1,
  "nomeTitular": "João Silva",
  "finalNumero": "1234",
  "bandeira": "Visa",
  "validade": "12/25",
  "limite": 5000,
  "template": "classic",
  "bloqueado": false
}
```

**Resposta:**
```json
{
  "message": "Card added successfully"
}
```

### 3. Bloquear Cartão
```
POST /cards/:id/block
```

Bloqueia um cartão específico pelo ID.

**Resposta:**
```json
{
  "message": "Card blocked successfully"
}
```

### 4. Desbloquear Cartão
```
POST /cards/:id/unblock
```

Desbloqueia um cartão específico pelo ID.

**Resposta:**
```json
{
  "message": "Card unblocked successfully"
}
```

## Deployment

Para fazer deploy no [Render](https://render.com), siga os passos:

1. Crie um novo Web Service no Render
2. Configure com os seguintes valores:
   - **Build Command:** `yarn install`
   - **Start Command:** `node app.js`

A aplicação estará disponível em seu URL do Render.

## Tecnologias

- **Express.js** - Framework web
- **Node.js** - Runtime JavaScript

## Licença

MIT
