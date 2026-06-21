"use client"

import { useTransition } from "react"
import { useForm, useWatch } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { toast } from "sonner"

import { createTransaction, updateTransaction } from "@/lib/actions/transactions"
import { CATEGORIES, type Transaction } from "@/lib/types"
import {
  transactionSchema,
  type TransactionFormInput,
  type TransactionFormValues,
} from "@/lib/validations/transaction"
import { Button } from "@/components/ui/button"
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { cn } from "@/lib/utils"

interface TransactionFormProps {
  transaction?: Transaction
  onSuccess: () => void
}

export function TransactionForm({ transaction, onSuccess }: TransactionFormProps) {
  const [isPending, startTransition] = useTransition()

  const form = useForm<TransactionFormInput, unknown, TransactionFormValues>({
    resolver: zodResolver(transactionSchema),
    defaultValues: transaction
      ? {
          description: transaction.description,
          amount: transaction.amount,
          date: transaction.date,
          type: transaction.type,
          category: transaction.category,
        }
      : {
          description: "",
          amount: 0,
          date: new Date().toISOString().slice(0, 10),
          type: "despesa",
          category: "Outros",
        },
  })

  const type = useWatch({ control: form.control, name: "type" })
  const category = useWatch({ control: form.control, name: "category" })

  function onSubmit(values: TransactionFormValues) {
    startTransition(async () => {
      const result = transaction
        ? await updateTransaction(transaction.id, values)
        : await createTransaction(values)

      if (result?.error) {
        form.setError("root", { message: result.error })
        return
      }

      toast.success(transaction ? "Transação atualizada." : "Transação criada.")
      onSuccess()
    })
  }

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <FieldGroup>
        <Field>
          <div className="flex gap-1.5 rounded-full border p-1">
            <button
              type="button"
              onClick={() => form.setValue("type", "receita")}
              className={cn(
                "flex-1 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors",
                type === "receita"
                  ? "border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400"
                  : "border-transparent text-muted-foreground hover:bg-muted"
              )}
            >
              Receita
            </button>
            <button
              type="button"
              onClick={() => form.setValue("type", "despesa")}
              className={cn(
                "flex-1 rounded-full border px-3 py-1.5 text-sm font-medium transition-colors",
                type === "despesa"
                  ? "border-rose-500 bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-400"
                  : "border-transparent text-muted-foreground hover:bg-muted"
              )}
            >
              Despesa
            </button>
          </div>
        </Field>

        <Field>
          <FieldLabel htmlFor="description">Descrição</FieldLabel>
          <Input id="description" {...form.register("description")} />
          {form.formState.errors.description && (
            <FieldError>{form.formState.errors.description.message}</FieldError>
          )}
        </Field>

        <Field orientation="responsive">
          <Field>
            <FieldLabel htmlFor="amount">Valor</FieldLabel>
            <Input id="amount" type="number" step="0.01" min="0" {...form.register("amount")} />
            {form.formState.errors.amount && (
              <FieldError>{form.formState.errors.amount.message}</FieldError>
            )}
          </Field>
          <Field>
            <FieldLabel htmlFor="date">Data</FieldLabel>
            <Input id="date" type="date" {...form.register("date")} />
            {form.formState.errors.date && (
              <FieldError>{form.formState.errors.date.message}</FieldError>
            )}
          </Field>
        </Field>

        <Field>
          <FieldLabel htmlFor="category">Categoria</FieldLabel>
          <Select
            value={category}
            onValueChange={(value) =>
              value && form.setValue("category", value as TransactionFormValues["category"])
            }
          >
            <SelectTrigger id="category" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {CATEGORIES.map((c) => (
                <SelectItem key={c} value={c}>
                  {c}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>

        {form.formState.errors.root && (
          <FieldError>{form.formState.errors.root.message}</FieldError>
        )}

        <Button type="submit" disabled={isPending}>
          {isPending ? "Salvando..." : transaction ? "Salvar alterações" : "Adicionar transação"}
        </Button>
      </FieldGroup>
    </form>
  )
}
