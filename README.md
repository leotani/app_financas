# Finanças

App de finanças pessoais: cadastro de receitas e despesas, categorização, dashboard com resumo do mês e gráfico por categoria, filtros, busca e exportação em CSV.

## Stack

- Next.js 16 (App Router) + TypeScript
- Tailwind CSS v4 + shadcn/ui
- Supabase (Postgres + Auth + Row Level Security)
- Recharts
- react-hook-form + zod

## Setup

### 1. Instalar dependências

```bash
npm install
```

### 2. Criar o projeto no Supabase

1. Crie um projeto em [supabase.com](https://supabase.com).
2. No SQL Editor do painel, rode o conteúdo de [`supabase/schema.sql`](supabase/schema.sql). Isso cria a tabela `transactions`, os enums de tipo/categoria, os índices e as policies de Row Level Security (cada usuário só vê e edita suas próprias transações).
3. Em **Project Settings > API**, copie a `Project URL` e a `anon public key`.

### 3. Configurar variáveis de ambiente

```bash
cp .env.local.example .env.local
```

Preencha `.env.local` com os valores copiados do Supabase:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

### 4. Rodar em desenvolvimento

```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000). Crie uma conta em `/signup` — se a confirmação de e-mail estiver habilitada no projeto Supabase, confirme o e-mail antes de entrar em `/login`.

## Scripts

- `npm run dev` — servidor de desenvolvimento
- `npm run build` — build de produção
- `npm run start` — roda o build de produção
- `npm run lint` — ESLint

## Estrutura

```
app/
  page.tsx                     # landing page
  login/, signup/               # autenticação
  (dashboard)/
    dashboard/                  # resumo do mês + gráfico por categoria
    transacoes/                 # CRUD, filtros, busca, export CSV
components/
  ui/                           # componentes shadcn/ui
  dashboard/, transactions/, nav/, auth/
lib/
  supabase/                     # clients (browser, server, middleware)
  actions/                      # server actions (auth, transações)
  types.ts, constants.ts, utils.ts
supabase/schema.sql             # schema + RLS para rodar no Supabase
```

## Deploy na Vercel

1. Importe o repositório em [vercel.com/new](https://vercel.com/new) (o Next.js é detectado automaticamente, não é preciso configuração extra).
2. Em **Settings > Environment Variables**, adicione:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Clique em **Deploy**. Em deploys futuros (novos pushes na branch principal), a Vercel builda e publica automaticamente.

## Segurança

- `NEXT_PUBLIC_SUPABASE_ANON_KEY` é a chave pública ("publishable") do Supabase — ela é **feita para ser exposta no frontend** (vai para o bundle do navegador). A proteção dos dados não vem de esconder essa chave, e sim das policies de Row Level Security em [`supabase/schema.sql`](supabase/schema.sql), que garantem que cada usuário só acessa as próprias transações (`auth.uid() = user_id`).
- A chave `service_role` do Supabase (que ignora RLS) **não é usada neste projeto** e nunca deve ser colocada em uma variável `NEXT_PUBLIC_*` nem commitada no repositório.
- `.env.local` (com as credenciais reais) nunca é commitado — está no `.gitignore`. Apenas `.env.local.example` (vazio) é versionado.
