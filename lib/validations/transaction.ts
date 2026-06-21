import { z } from "zod"

import { CATEGORIES } from "@/lib/types"

export const transactionSchema = z.object({
  description: z.string().trim().min(1, "Informe uma descrição.").max(120),
  amount: z.coerce.number().positive("O valor deve ser maior que zero."),
  date: z.string().min(1, "Informe a data."),
  type: z.enum(["receita", "despesa"]),
  category: z.enum(CATEGORIES),
})

export type TransactionFormInput = z.input<typeof transactionSchema>
export type TransactionFormValues = z.infer<typeof transactionSchema>
