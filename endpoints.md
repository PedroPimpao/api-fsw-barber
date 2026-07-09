## Arquitetura

```bash
Frontend (NextJS)
       |
       | HTTP/REST
       |
Backend (NodeJS)
 ├── Auth
 ├── Users
 ├── Barbershops
 ├── Services
 ├── Bookings
 └── Prisma/PostgreSQL
```

## Stack

```bash
NodeJS
Express
Prisma ORM
JWT
Passport.js (Google/Github OAuth)
PostgreSQL
```

## Módulo de Autenticação

```bash
Passport.js
+
JWT
+
Google OAuth
+
Github OAuth
```

### Fluxo

```bash
Frontend
   ↓
GET /auth/google

Google
   ↓
GET /auth/google/callback

Backend
   ↓
Cria/Busca usuário

Backend
   ↓
Gera JWT

Frontend
   ↓
Armazena JWT
```

# Rotas de Autenticação

## Login Google

```
GET /auth/google
```

Redireciona para OAuth Google.

---

## Callback Google

```
GET /auth/google/callback
```

Retorno:

```
{
  "token":"jwt",
  "user": {
    "id":"",
    "name":"",
    "email":""
  }
}
```

---

## Login Github

```
GET /auth/github
```

---

## Callback Github

```
GET /auth/github/callback
```

---

## Perfil logado

```
GET /auth/me
```

Headers:

```
Authorization: Bearer JWT
```

Resposta:

```
{
  "id":"",
  "name":"",
  "email":"",
  "image":""
}
```
### Cadastro

```
POST /auth/register
```

Body

```
{
  "name":"Pedro",
  "email":"pedro@email.com",
  "password":"12345678"
}
```

Resposta

```
{
  "token":"jwt",
  "user": {}
}
```

---

### Login

```
POST /auth/login
```

Body

```
{
  "email":"pedro@email.com",
  "password":"12345678"
}
```

Resposta

```
{
  "token":"jwt",
  "user": {}
}
```

---

### Logout

Como será JWT, basta invalidar no frontend (ou implementar blacklist futuramente).

```
POST /auth/logout
```

---

### Alterar senha (usuário autenticado)

```
PATCH /auth/password
```

Body

```
{
    "currentPassword":"123",
    "newPassword":"456"
}
```

---

## Recuperação de senha

Fluxo recomendado:

```
Esqueci senha

↓

Solicita recuperação

↓

Recebe e-mail

↓

Token

↓

Nova senha
```

Endpoints

### Solicitar recuperação

```
POST /auth/forgot-password
```

Body

```
{
    "email":"pedro@email.com"
}
```

Resposta

```
{
    "message":"Email enviado."
}
```

---

### Validar token

```
POST /auth/validate-reset-token
```

Body

```
{
    "token":"..."
}
```

Resposta

```
{
    "valid":true
}
```

---

### Redefinir senha

```
POST /auth/reset-password
```

Body

```
{
    "token":"...",
    "password":"NovaSenha123"
}
```

Resposta

```
{
    "message":"Senha alterada."
}
```

---

Também acrescentaria:

### Atualizar perfil

```
PATCH /users/me
```

pois normalmente o usuário altera apenas o próprio perfil.

---

### Excluir conta

```
DELETE /users/me
```

---

### Atualizar foto

```
PATCH /users/me/avatar
```

(se futuramente existir upload)

# Módulo de Usuários



## Buscar usuário

```
GET /users/:id
```

Resposta:

```
{
  "id":"",
  "name":"",
  "email":""
}
```

---

## Atualizar usuário

```
PUT /users/:id
```

Body:

```
{
  "name":"Pedro"
}
```

---

# Módulo Barbearias

---

## Listar barbearias

Tela inicial.

```
GET /barbershops
```

Query params:

```
GET /barbershops?search=elite
```

Resposta:

```
[
  {
    "id":"",
    "name":"",
    "address":"",
    "imageUrl":""
  }
]
```

---

## Buscar barbearia por ID

```
GET /barbershops/:id
```

Resposta:

```
{
  "id":"",
  "name":"",
  "address":"",
  "description":"",
  "phones": [],
  "imageUrl":""
}
```

---

## Buscar serviços da barbearia

```
GET /barbershops/:id/services
```

Resposta:

```
[
  {
    "id":"",
    "name":"",
    "price":50
  }
]
```

---

# Módulo Serviços

Você pode acessar serviços tanto pela barbearia quanto diretamente.

---

## Buscar serviço

```
GET /services/:id
```

Resposta:

```
{
  "id":"",
  "name":"",
  "description":"",
  "price":50,
  "barbershop": {
    "id":"",
    "name":""
  }
}
```

---

## Buscar serviços

Para a funcionalidade de pesquisa.

```
GET /services
```

Query:

```
GET /services?search=corte
```

Resposta:

```
[
  {
    "id":"",
    "name":"Corte",
    "price":40
  }
]
```

---

# Módulo Agendamentos

Esse é o coração do sistema.

---

## Criar agendamento

```
POST /bookings
```

Body:

```
{
  "serviceId":"uuid",
  "date":"2026-06-20T15:00:00"
}
```

O usuário vem do JWT.

Resposta:

```
{
  "id":"",
  "date":"",
  "service": {}
}
```

---

## Buscar meus agendamentos

```
GET /bookings
```

Resposta:

```
[
  {
    "id":"",
    "date":"",
    "service": {},
    "barbershop": {}
  }
]
```

---

## Buscar agendamento específico

```
GET /bookings/:id
```

---

## Cancelar agendamento

```
DELETE /bookings/:id
```

Resposta:

```
{
  "message":"Agendamento cancelado"
}
```

---

# Agendamentos futuros

Atualmente seu sistema separa visualmente:

```
Confirmados
Concluídos
```

Mas o schema não possui status.

Hoje provavelmente você faz algo assim:

```
if (booking.date>now)
```

=> Confirmado

```
if (booking.date<now)
```

=> Concluído

```

Sugiro fortemente adicionar:

```prisma
enum BookingStatus {
  SCHEDULED
  CONFIRMED
  COMPLETED
  CANCELED
}
```

No model:

```
status BookingStatus @default(SCHEDULED)
```

---

## Buscar agendamentos futuros

```
GET /bookings/upcoming
```

Resposta:

```
[
  {}
]
```

---

## Buscar agendamentos concluídos

```
GET /bookings/completed
```

Resposta:
```
[
  {}
]
```

---
# Estrutura ideal dos Controllers

```
src
│
├── modules
│
├── auth
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   ├── auth.routes.ts
│
├── users
│   ├── users.controller.ts
│   ├── users.service.ts
│   ├── users.routes.ts
│
├── barbershops
│   ├── barbershop.controller.ts
│   ├── barbershop.service.ts
│   ├── barbershop.routes.ts
│
├── services
│   ├── services.controller.ts
│   ├── services.service.ts
│   ├── services.routes.ts
│
├── bookings
│   ├── booking.controller.ts
│   ├── booking.service.ts
│   ├── booking.routes.ts
│
├── middlewares
│   └── auth.middleware.ts
│
├── prisma
│   └── client.ts
│
└── server.ts
```