# CONTEXTO_PROJETO.md

# FSW Barber API

## Sobre o projeto

O FSW Barber é um SaaS para gerenciamento de barbearias que permite aos usuários localizar estabelecimentos, visualizar serviços disponíveis e realizar agendamentos de forma totalmente online.

Originalmente desenvolvido em uma arquitetura Full Stack com Next.js (Frontend e Backend no mesmo projeto), o sistema está sendo migrado para uma arquitetura desacoplada, separando o Frontend e o Backend em repositórios independentes que se comunicam por meio de uma API REST.

O objetivo dessa mudança é melhorar a escalabilidade, manutenção, organização do código e facilitar futuras integrações.

---

# Objetivos

O sistema possui como principais objetivos:

- Permitir que clientes encontrem barbearias próximas ou pesquisem por serviços.
- Permitir o agendamento de serviços de maneira simples.
- Centralizar o histórico de agendamentos do usuário.
- Disponibilizar autenticação segura utilizando OAuth e autenticação tradicional.
- Servir como base para futuras funcionalidades administrativas.

---

# Arquitetura

O projeto é dividido em dois repositórios.

```
Frontend (Next.js)

↓

HTTP / REST API

↓

Backend (Node.js + Express)

↓

Prisma ORM

↓

PostgreSQL
```

Cada aplicação possui responsabilidade única.

## Frontend

Responsável por:

- Interface do usuário
- Autenticação
- Consumo da API
- Gerenciamento de sessão
- Navegação
- Experiência do usuário

## Backend

Responsável por:

- Regras de negócio
- Autenticação
- Autorização
- Validação de dados
- Persistência
- Integração com banco de dados
- Emissão de JWT
- Integrações futuras

---

# Stack

## Frontend

- Next.js
- React
- TypeScript
- TailwindCSS
- Shadcn UI
- Axios

## Backend

- Node.js
- Express
- TypeScript
- Prisma ORM
- PostgreSQL
- Passport.js
- JWT
- Bcrypt
- Zod

---

# Autenticação

O sistema suporta múltiplos métodos de autenticação.

## OAuth

- Google
- GitHub

## Login tradicional

- Nome
- Email
- Senha

As senhas são armazenadas utilizando hash (bcrypt).

Após autenticação bem-sucedida, a API retorna um JWT utilizado nas requisições autenticadas.

---

# Recuperação de senha

O sistema possui fluxo de recuperação de senha.

Fluxo:

1. Usuário solicita recuperação.
2. Sistema gera token temporário.
3. Token enviado por email.
4. Usuário redefine sua senha.
5. Token é invalidado.

---

# Principais módulos

## Auth

Responsável por:

- Login
- Cadastro
- OAuth
- Recuperação de senha
- Emissão de JWT

---

## Users

Responsável por:

- Perfil
- Atualização de dados
- Informações do usuário

---

## Barbershops

Responsável por:

- Listagem
- Pesquisa
- Informações da barbearia

---

## Services

Responsável por:

- Serviços oferecidos
- Pesquisa de serviços
- Informações detalhadas

---

## Bookings

Responsável por:

- Agendamentos
- Histórico
- Cancelamentos

---

# Estrutura do Backend

```
src/

modules/
    auth/
    users/
    barbershops/
    services/
    bookings/

middlewares/

prisma/

config/

utils/

types/

server.ts
```

Cada módulo possui sua própria estrutura.

Exemplo:

```
auth/

auth.controller.ts

auth.service.ts

auth.routes.ts

auth.validation.ts

auth.types.ts
```

---

# Banco de Dados

Banco utilizado:

- PostgreSQL

ORM:

- Prisma ORM

Todas as alterações estruturais do banco devem ser realizadas através de migrations.

---

# Comunicação entre aplicações

Toda comunicação entre Frontend e Backend ocorre via API REST.

Formato padrão:

```
JSON
```

Todas as respostas devem seguir um padrão consistente.

Exemplo:

```json
{
    "success": true,
    "data": {}
}
```

Em caso de erro:

```json
{
    "success": false,
    "message": "Descrição do erro"
}
```

---

# Autorização

Endpoints privados exigem JWT.

Exemplo:

Authorization:

```
Bearer TOKEN
```

O usuário autenticado é identificado através do token, evitando o envio do ID do usuário pelo Frontend.

---

# Regras de negócio

As principais regras atuais do sistema são:

- Apenas usuários autenticados podem realizar agendamentos.
- Apenas usuários autenticados podem visualizar seus agendamentos.
- Apenas o proprietário do agendamento pode cancelá-lo.
- Um agendamento pertence a um único usuário.
- Um serviço pertence a uma única barbearia.
- Uma barbearia possui vários serviços.
- Um usuário pode possuir diversos agendamentos.

---

# Status dos agendamentos

Os agendamentos possuem um status próprio.

Exemplo:

- SCHEDULED
- CONFIRMED
- COMPLETED
- CANCELED

Esse status facilita consultas e futuras integrações.

---

# Padrões utilizados

Durante o desenvolvimento deverão ser seguidos os seguintes padrões:

- REST API
- Clean Code
- Separação por módulos
- Controllers enxutos
- Regras de negócio concentradas nos Services
- Prisma apenas dentro dos Services
- Validação utilizando Zod
- Tipagem forte com TypeScript

---

# Segurança

Boas práticas adotadas:

- JWT
- Hash de senha com bcrypt
- Validação de entrada
- Validação de autenticação
- Tratamento centralizado de erros
- Não exposição de informações sensíveis

---

# Escalabilidade

A arquitetura foi planejada para permitir futura implementação de:

- Painel administrativo
- Gestão de funcionários
- Horários de funcionamento
- Agenda por barbeiro
- Upload de imagens
- Avaliações
- Sistema de pagamentos
- Notificações
- Cupons
- Assinaturas
- Dashboard financeiro

---

# Convenções

Algumas convenções adotadas no projeto:

- UUID como chave primária.
- Datas armazenadas em UTC.
- API versionada.
- Endpoints seguindo padrão REST.
- Código escrito em TypeScript.
- Commits seguindo Conventional Commits.

---

# Roadmap

Planejamento das próximas evoluções do sistema:

- Painel administrativo
- Gestão de barbeiros
- Cadastro de horários disponíveis
- Upload de imagens
- Pagamentos online
- Notificações por email
- Notificações push
- Dashboard administrativo
- Relatórios
- Sistema de avaliações

---

# Observações

Este documento possui como objetivo contextualizar tecnicamente o projeto.

A documentação detalhada da API encontra-se no arquivo `endpoints.md`.

Os requisitos funcionais e objetivos do produto encontram-se documentados no arquivo `PRD.md`.