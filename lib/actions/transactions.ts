"use server"

import { revalidatePath } from "next/cache"

import { createClient } from "@/lib/supabase/server"
import type { Transaction, TransactionFilters } from "@/lib/types"
import { transactionSchema, type TransactionFormValues } from "@/lib/validations/transaction"

export interface TransactionActionState {
  error?: string
}

export async function listTransactions(filters: TransactionFilters = {}) {
  const supabase = await createClient()

  let query = supabase
    .from("transactions")
    .select("*")
    .order("date", { ascending: false })
    .order("created_at", { ascending: false })

  if (filters.year) {
    const month = filters.month ?? null
    const start = month
      ? `${filters.year}-${String(month).padStart(2, "0")}-01`
      : `${filters.year}-01-01`
    const endDate = month
      ? new Date(filters.year, month, 1)
      : new Date(filters.year + 1, 0, 1)
    const end = endDate.toISOString().slice(0, 10)

    query = query.gte("date", start).lt("date", end)
  }

  if (filters.category) {
    query = query.eq("category", filters.category)
  }

  if (filters.search) {
    query = query.ilike("description", `%${filters.search}%`)
  }

  const { data, error } = await query

  if (error) {
    throw new Error("Não foi possível carregar as transações.")
  }

  return data as Transaction[]
}

export async function createTransaction(
  values: TransactionFormValues
): Promise<TransactionActionState> {
  const parsed = transactionSchema.safeParse(values)

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Dados inválidos." }
  }

  const supabase = await createClient()
  const { data: auth } = await supabase.auth.getUser()

  if (!auth.user) {
    return { error: "Sessão expirada. Faça login novamente." }
  }

  const { error } = await supabase.from("transactions").insert({
    ...parsed.data,
    user_id: auth.user.id,
  })

  if (error) {
    return { error: "Não foi possível salvar a transação." }
  }

  revalidatePath("/dashboard")
  revalidatePath("/transacoes")
  return {}
}

export async function updateTransaction(
  id: string,
  values: TransactionFormValues
): Promise<TransactionActionState> {
  const parsed = transactionSchema.safeParse(values)

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Dados inválidos." }
  }

  const supabase = await createClient()
  const { error } = await supabase
    .from("transactions")
    .update(parsed.data)
    .eq("id", id)

  if (error) {
    return { error: "Não foi possível atualizar a transação." }
  }

  revalidatePath("/dashboard")
  revalidatePath("/transacoes")
  return {}
}

export async function deleteTransaction(id: string) {
  const supabase = await createClient()
  const { error } = await supabase.from("transactions").delete().eq("id", id)

  if (error) {
    throw new Error("Não foi possível excluir a transação.")
  }

  revalidatePath("/dashboard")
  revalidatePath("/transacoes")
}
