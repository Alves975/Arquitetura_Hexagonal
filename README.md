# Arquitetura Hexagonal com TypeScript

Laboratório pequeno e executável de cadastro de usuários, criado para mostrar como o domínio pode permanecer independente de Express, bcrypt e persistência.

> **Status:** Learning / Architecture Lab. O foco é a separação de responsabilidades, não a quantidade de funcionalidades.

## Problema

Quando regra de negócio, framework HTTP e banco ficam acoplados, testar e trocar a infraestrutura se torna difícil. Este exemplo aplica Ports & Adapters a um único caso de uso para deixar as dependências visíveis no código.

## Fluxo implementado

- `POST /usuarios` valida a entrada HTTP;
- `RegisterUser` normaliza o e-mail e impede duplicidade;
- `PasswordHasher` abstrai o hash da senha;
- `UserRepository` abstrai a persistência;
- o adapter em memória permite executar e testar sem banco;
- a resposta nunca expõe o hash da senha.

## Arquitetura

```mermaid
flowchart TB
    HTTP[Express HTTP Adapter] --> UseCase[RegisterUser]
    UseCase --> RepoPort[UserRepository Port]
    UseCase --> HashPort[PasswordHasher Port]
    RepoPort --> Memory[InMemory Adapter]
    HashPort --> Bcrypt[Bcrypt Adapter]
```

O sentido das dependências aponta para o núcleo: Express conhece o caso de uso, e o caso de uso conhece apenas contratos do domínio.

## O que é uma porta?

Uma porta é um contrato que descreve o que a aplicação precisa sem escolher uma tecnologia. Neste projeto:

- [`UserRepository`](src/domain/ports/UserRepository.ts) define busca e persistência de usuários;
- [`PasswordHasher`](src/domain/ports/PasswordHasher.ts) define a geração do hash de senha.

## O que é um adapter?

Um adapter traduz uma tecnologia para uma porta:

- [`InMemoryUserRepository`](src/adapters/persistence/InMemoryUserRepository.ts) implementa persistência em memória;
- [`BcryptPasswordHasher`](src/adapters/security/BcryptPasswordHasher.ts) implementa hash com bcrypt;
- [`createApp`](src/infrastructure/http/createApp.ts) traduz HTTP/Express para o caso de uso.

## Estrutura

```text
src/
├── domain/
│   ├── errors/
│   ├── ports/
│   └── User.ts
├── application/use-cases/RegisterUser.ts
├── adapters/
│   ├── persistence/InMemoryUserRepository.ts
│   └── security/BcryptPasswordHasher.ts
├── infrastructure/http/createApp.ts
└── main.ts
tests/
├── register-user.test.ts
└── http.test.ts
```

Há uma única árvore principal. As implementações antigas e paralelas continuam recuperáveis pelo histórico Git da branch `main` anterior à refatoração.

## Como executar

Requisitos: Node.js 22+.

```bash
npm ci
npm run dev
```

A API inicia em `http://localhost:4000`.

### Exemplo

```http
POST /usuarios
Content-Type: application/json

{
  "name": "Eduardo",
  "email": "eduardo@example.com",
  "password": "strong-password"
}
```

Resposta esperada:

```json
{
  "id": "<uuid>",
  "name": "Eduardo",
  "email": "eduardo@example.com"
}
```

## Qualidade

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

Os testes verificam o caso de uso, e-mail duplicado, ausência do hash na saída, validação HTTP e integração do endpoint.

## CI

O workflow [`ci.yml`](.github/workflows/ci.yml) executa instalação limpa, lint, typecheck, testes e build em todo `push` e `pull_request`. O badge será incluído apenas depois da primeira execução verde.

## Decisões de engenharia

- **Escopo deliberadamente pequeno:** um caso de uso deixa a arquitetura fácil de avaliar.
- **Domínio sem Express:** nenhum arquivo em `src/domain` importa o framework HTTP.
- **Persistência em memória:** reduz o atrito para executar o laboratório e acelera os testes.
- **Hash como porta:** bcrypt pode ser substituído sem alterar o caso de uso.
- **Erros de domínio explícitos:** duplicidade não depende de status HTTP; o adapter decide traduzi-la para `409`.

## Limitações e próximos passos

- a persistência é volátil e reinicia com o processo;
- não há autenticação ou emissão de token;
- a validação de e-mail é propositalmente simples;
- um adapter PostgreSQL e testes de contrato podem ser adicionados sem mudar o domínio.

## O que este projeto demonstra

- TypeScript estrito;
- Ports & Adapters em arquivos reais e navegáveis;
- inversão de dependência;
- testes de unidade e integração HTTP;
- lint, typecheck, build e GitHub Actions.
