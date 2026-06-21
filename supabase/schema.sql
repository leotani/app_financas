-- Schema do app de Finanças Pessoais
-- Rode este script no SQL Editor do painel do Supabase (Project > SQL Editor)

-- Tipos enumerados ------------------------------------------------------

create type transaction_type as enum ('receita', 'despesa');

create type transaction_category as enum (
  'Alimentação',
  'Transporte',
  'Moradia',
  'Lazer',
  'Saúde',
  'Educação',
  'Salário',
  'Freelance',
  'Investimento',
  'Outros'
);

-- Tabela de transações ---------------------------------------------------

create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  description text not null,
  amount numeric(12, 2) not null check (amount > 0),
  date date not null,
  type transaction_type not null,
  category transaction_category not null,
  created_at timestamptz not null default now()
);

create index if not exists transactions_user_id_date_idx
  on public.transactions (user_id, date desc);

create index if not exists transactions_user_id_category_idx
  on public.transactions (user_id, category);

-- Row Level Security -----------------------------------------------------

alter table public.transactions enable row level security;

create policy "Usuários podem ver suas próprias transações"
  on public.transactions for select
  using (auth.uid() = user_id);

create policy "Usuários podem criar suas próprias transações"
  on public.transactions for insert
  with check (auth.uid() = user_id);

create policy "Usuários podem editar suas próprias transações"
  on public.transactions for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Usuários podem excluir suas próprias transações"
  on public.transactions for delete
  using (auth.uid() = user_id);
