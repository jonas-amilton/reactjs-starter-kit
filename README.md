# ReactJS Starter Kit

React 19 + TypeScript + Vite + Tailwind CSS v4 + React Router v7 + Axios, organizado em **Feature-Based Architecture**.

## Rodar

```bash
cp .env.example .env
npm install
npm run dev
```

Variáveis: `VITE_API_URL` (base da API, padrão `/api/v1`), `VITE_APP_NAME` (nome do app e título da aba) e `API_PROXY_TARGET` (destino do proxy em dev, padrão `http://127.0.0.1:8000`).

## Rotas

- `/` — página inicial autenticada (`HomePage`)
- `/login` — entrada
- `/register` — criação de conta

## Estrutura

O projeto usa o alias `@/*` apontando para `src/*`:

```text
src/
├── app/
│   ├── layouts/     # AppLayout
│   ├── App.tsx      # Composição de providers e rotas
│   ├── providers.tsx
│   └── router.tsx
├── features/
│   ├── auth/        # api, components (AuthGuard, AuthLayout), context, hooks, pages, types e index.ts
│   └── home/        # pages (HomePage) e index.ts
├── shared/
│   ├── api/         # Cliente Axios base, parseApiError e tipagens comuns
│   ├── components/  # Field e PageLoader
│   ├── config/      # env.ts (leitura centralizada de variáveis)
│   └── styles/      # index.css (Tailwind CSS v4)
└── main.tsx
```

### Fronteiras de importação (ESLint)

As dependências seguem fluxo unidirecional (`shared` -> `features` -> `app`), validado via `no-restricted-imports` no `eslint.config.js`:

- `shared/` não pode importar de `features/` nem de `app/`.
- `features/` não pode importar de `app/`.
- Todo import externo para uma feature deve passar pelo barrel público (`@/features/<nome>`), nunca por arquivos internos.

## Sessão

A sessão fica em cookie `HttpOnly` definido pela API (`withCredentials: true`); o JavaScript não armazena nem lê tokens. No boot, `GET /auth/me` restaura o usuário enquanto o `AuthGuard` exibe o `PageLoader`. Em respostas `401`, o interceptor de `features/auth` tenta `POST /auth/refresh` uma vez (compartilhando a mesma promise em requisições simultâneas); se falhar, limpa o estado de autenticação e o `AuthGuard` redireciona para `/login`. O logout chama `POST /auth/logout` e limpa o estado local no `finally`.

## Scripts

- `npm run dev` — servidor de desenvolvimento
- `npm run build` — type-check + build de produção
- `npm run lint` — ESLint (regras de código e fronteiras de arquitetura)
- `npm run format` — formata o projeto com Prettier
- `npm run format:check` — valida a formatação sem alterar arquivos
- `npm run preview` — preview do build de produção
