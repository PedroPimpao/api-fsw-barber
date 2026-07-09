# PRD.md

# Product Requirements Document (PRD)

## FSW Barber

**Versão:** 1.0
**Status:** Em desenvolvimento
**Tipo de produto:** SaaS (Software as a Service)

---

# 1. Visão do Produto

O FSW Barber é uma plataforma web que conecta clientes e barbearias, permitindo que usuários encontrem estabelecimentos, consultem serviços disponíveis e realizem agendamentos online de forma rápida e segura.

O projeto nasceu como uma aplicação Full Stack utilizando Next.js, mas está sendo evoluído para uma arquitetura desacoplada baseada em Frontend e Backend independentes, possibilitando maior escalabilidade, manutenção e evolução do sistema.

O objetivo é transformar o FSW Barber em um SaaS capaz de atender múltiplas barbearias, oferecendo uma experiência moderna tanto para clientes quanto para administradores.

---

# 2. Problema

Grande parte das pequenas e médias barbearias ainda realiza seus agendamentos por telefone, WhatsApp ou presencialmente.

Esse modelo gera problemas como:

* horários duplicados;
* dificuldade para controlar agendamentos;
* falta de histórico dos clientes;
* pouca organização da agenda;
* indisponibilidade para agendamentos fora do horário comercial.

O FSW Barber busca resolver esses problemas oferecendo um sistema de agendamento totalmente online.

---

# 3. Objetivos

## Objetivo principal

Disponibilizar uma plataforma que permita aos clientes localizar barbearias e realizar agendamentos de maneira simples, rápida e segura.

## Objetivos secundários

* centralizar os agendamentos;
* melhorar a experiência do cliente;
* permitir autenticação moderna;
* oferecer uma arquitetura escalável;
* servir de base para futuras funcionalidades administrativas.

---

# 4. Público-alvo

## Clientes

Usuários que desejam:

* encontrar barbearias;
* visualizar serviços;
* agendar horários;
* acompanhar seus agendamentos.

## Proprietários de Barbearias (futuro)

Usuários responsáveis por:

* cadastrar funcionários;
* cadastrar serviços;
* acompanhar agenda;
* administrar horários.

---

# 5. Escopo do MVP

O MVP contempla as seguintes funcionalidades.

## Autenticação

* Login com Google.
* Login com GitHub.
* Cadastro por nome, email e senha.
* Login por email e senha.
* Recuperação de senha.
* Logout.

---

## Perfil

O usuário poderá:

* visualizar seus dados;
* atualizar seu nome;
* alterar sua senha;
* excluir sua conta (futuramente).

---

## Barbearias

O usuário poderá:

* listar barbearias;
* pesquisar barbearias pelo nome;
* visualizar detalhes de uma barbearia;
* visualizar os serviços disponíveis.

---

## Serviços

O usuário poderá:

* pesquisar serviços;
* visualizar detalhes de um serviço.

---

## Agendamentos

O usuário autenticado poderá:

* criar agendamentos;
* visualizar próximos agendamentos;
* visualizar histórico;
* cancelar agendamentos.

---

# 6. Funcionalidades Futuras

As funcionalidades abaixo não fazem parte do MVP, mas fazem parte da visão do produto.

## Administração

* painel administrativo;
* cadastro de barbeiros;
* cadastro de horários;
* gestão de agenda;
* gestão de clientes.

## Financeiro

* pagamentos online;
* assinatura Premium;
* dashboard financeiro;
* relatórios.

## Comunicação

* notificações por email;
* notificações push;
* lembretes de agendamento.

## Marketing

* sistema de avaliações;
* cupons de desconto;
* programa de fidelidade;
* favoritos.

---

# 7. Requisitos Funcionais

## RF01

O sistema deve permitir autenticação via Google.

## RF02

O sistema deve permitir autenticação via GitHub.

## RF03

O sistema deve permitir cadastro utilizando nome, email e senha.

## RF04

O sistema deve permitir login utilizando email e senha.

## RF05

O sistema deve permitir recuperação de senha.

## RF06

O sistema deve listar todas as barbearias cadastradas.

## RF07

O sistema deve permitir pesquisar barbearias pelo nome.

## RF08

O sistema deve permitir pesquisar serviços.

## RF09

O sistema deve permitir visualizar os detalhes de uma barbearia.

## RF10

O sistema deve permitir visualizar os serviços de uma barbearia.

## RF11

O sistema deve permitir criar agendamentos.

## RF12

O sistema deve permitir cancelar agendamentos.

## RF13

O sistema deve permitir visualizar agendamentos futuros.

## RF14

O sistema deve permitir visualizar o histórico de agendamentos.

---

# 8. Requisitos Não Funcionais

* API REST.
* Arquitetura desacoplada.
* Comunicação via JSON.
* Banco PostgreSQL.
* Prisma ORM.
* JWT para autenticação.
* OAuth para login social.
* Senhas armazenadas com hash (bcrypt).
* TypeScript em todo o projeto.
* Código modular.
* Escalabilidade horizontal.
* Versionamento da API.

---

# 9. Regras de Negócio

## RN01

Somente usuários autenticados podem criar agendamentos.

## RN02

Somente usuários autenticados podem visualizar seus agendamentos.

## RN03

Um agendamento pertence a apenas um usuário.

## RN04

Um serviço pertence a apenas uma barbearia.

## RN05

Uma barbearia pode possuir diversos serviços.

## RN06

O usuário pode cancelar apenas seus próprios agendamentos.

## RN07

A autenticação deve ocorrer antes de qualquer operação protegida.

## RN08

Cada email deve ser único no sistema.

---

# 10. Fluxos Principais

## Cadastro

Cadastro

↓

Validação

↓

Criação do usuário

↓

Login automático

↓

Página inicial

---

## Login

Login

↓

Validação

↓

JWT

↓

Área autenticada

---

## Recuperação de senha

Solicitação

↓

Envio de email

↓

Token

↓

Nova senha

↓

Login

---

## Agendamento

Selecionar barbearia

↓

Selecionar serviço

↓

Selecionar horário

↓

Confirmar

↓

Agendamento criado

---

# 11. Critérios de Aceite

## Cadastro

* nome obrigatório;
* email válido;
* senha mínima definida;
* email único.

## Login

* credenciais válidas;
* retorno de JWT.

## Agendamento

* usuário autenticado;
* serviço existente;
* horário válido.

## Recuperação de senha

* envio de email;
* token válido;
* redefinição da senha.

---

# 12. Tecnologias

## Frontend

* Next.js
* React
* TypeScript
* TailwindCSS
* Shadcn UI

## Backend

* Node.js
* Express
* Prisma ORM
* PostgreSQL
* Passport.js
* JWT
* Bcrypt

---

# 13. Roadmap

## Curto prazo

* conclusão da separação Frontend/Backend;
* autenticação tradicional;
* recuperação de senha.

## Médio prazo

* painel administrativo;
* cadastro de barbeiros;
* upload de imagens;
* notificações.

## Longo prazo

* pagamentos online;
* dashboard financeiro;
* aplicativo mobile;
* programa de fidelidade;
* sistema de avaliações.

---

# 14. Métricas de Sucesso

O sucesso do produto poderá ser medido através de indicadores como:

* número de usuários cadastrados;
* número de agendamentos realizados;
* taxa de conversão entre visitantes e usuários cadastrados;
* quantidade de barbearias cadastradas;
* taxa de cancelamento de agendamentos;
* retenção de usuários.

---

# 15. Fora do Escopo

As funcionalidades abaixo não fazem parte da primeira versão do produto.

* chat entre cliente e barbearia;
* pagamentos recorrentes;
* marketplace de produtos;
* integração com ERP;
* emissão de nota fiscal;
* gestão de estoque;
* sistema de franquias.

---

# 16. Considerações Finais

Este documento descreve os requisitos funcionais e não funcionais do FSW Barber, servindo como referência para o planejamento, desenvolvimento e evolução do produto.

Mudanças de escopo, novos módulos ou alterações significativas deverão refletir neste documento para manter o alinhamento entre produto e desenvolvimento.
