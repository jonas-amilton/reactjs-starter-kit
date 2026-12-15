# ReactJS Starter Kit

React 19 + TypeScript + Vite + Tailwind CSS v4 + React Router v7 + Axios.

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

```text
src/
├── api/         # Cliente Axios (withCredentials) e parser de erros
├── components/  # Layouts (AppLayout, AuthLayout) e campo de formulário (Field)
├── contexts/    # AuthContext e hook useAuth
├── pages/       # HomePage, LoginPage, RegisterPage
├── routes/      # AuthGuard (rotas públicas e privadas)
└── types/       # Tipagens de API e autenticação
```

## Sessão

A sessão fica em cookie `HttpOnly` definido pela API (`withCredentials: true`); o JavaScript não armazena nem lê tokens. No boot, `GET /auth/me` restaura o usuário e, em respostas `401`, o cliente tenta `POST /auth/refresh` uma vez antes de redirecionar para `/login`. O logout chama `POST /auth/logout`.

## Scripts

- `npm run dev` — servidor de desenvolvimento
- `npm run build` — type-check + build de produção
- `npm run lint` — ESLint
- `npm run preview` — preview do build de produção
