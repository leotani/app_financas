export type TransactionType = "receita" | "despesa"

export const CATEGORIES = [
  "Alimentação",
  "Transporte",
  "Moradia",
  "Lazer",
  "Saúde",
  "Educação",
  "Salário",
  "Freelance",
  "Investimento",
  "Outros",
] as const

export type Category = (typeof CATEGORIES)[number]

export interface Transaction {
  id: string
  user_id: string
  description: string
  amount: number
  date: string
  type: TransactionType
  category: Category
  created_at: string
}

export interface TransactionFilters {
  month?: number
  year?: number
  category?: Category
  search?: string
}
