-- Rode este script no SQL Editor do painel do Supabase para adicionar a
-- categoria "Investimento" a um projeto que já tenha rodado o schema.sql original.

alter type transaction_category add value 'Investimento';
