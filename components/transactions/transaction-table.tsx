"use client"

import { Pencil, Plus } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { DeleteTransactionButton } from "@/components/transactions/delete-transaction-button"
import { TransactionDialog } from "@/components/transactions/transaction-dialog"
import type { Transaction } from "@/lib/types"
import { cn, formatCurrency, formatDate } from "@/lib/utils"

export function TransactionTable({ transactions }: { transactions: Transaction[] }) {
  if (transactions.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 rounded-lg border border-dashed py-16 text-center">
        <p className="text-muted-foreground">Nenhuma transação encontrada.</p>
        <TransactionDialog
          trigger={
            <Button variant="outline">
              <Plus className="size-4" /> Adicionar transação
            </Button>
          }
        />
      </div>
    )
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Data</TableHead>
          <TableHead>Descrição</TableHead>
          <TableHead>Categoria</TableHead>
          <TableHead>Tipo</TableHead>
          <TableHead className="text-right">Valor</TableHead>
          <TableHead className="w-0">
            <span className="sr-only">Ações</span>
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {transactions.map((t) => (
          <TableRow key={t.id}>
            <TableCell className="whitespace-nowrap">{formatDate(t.date)}</TableCell>
            <TableCell className="max-w-50 truncate">{t.description}</TableCell>
            <TableCell>
              <Badge variant="secondary">{t.category}</Badge>
            </TableCell>
            <TableCell>
              <span className={t.type === "receita" ? "text-emerald-600" : "text-rose-600"}>
                {t.type === "receita" ? "Receita" : "Despesa"}
              </span>
            </TableCell>
            <TableCell
              className={cn(
                "text-right font-medium whitespace-nowrap",
                t.type === "receita" ? "text-emerald-600" : "text-rose-600"
              )}
            >
              {t.type === "receita" ? "+ " : "- "}
              {formatCurrency(t.amount)}
            </TableCell>
            <TableCell>
              <div className="flex items-center justify-end gap-1">
                <TransactionDialog
                  transaction={t}
                  trigger={
                    <Button variant="ghost" size="icon" aria-label="Editar transação">
                      <Pencil className="size-4" />
                    </Button>
                  }
                />
                <DeleteTransactionButton id={t.id} />
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
