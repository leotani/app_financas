"use client"

import { useState } from "react"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { TransactionForm } from "@/components/transactions/transaction-form"
import type { Transaction } from "@/lib/types"

interface TransactionDialogProps {
  transaction?: Transaction
  trigger: React.ReactElement
}

export function TransactionDialog({ transaction, trigger }: TransactionDialogProps) {
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger render={trigger} />
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{transaction ? "Editar transação" : "Nova transação"}</DialogTitle>
        </DialogHeader>
        <TransactionForm transaction={transaction} onSuccess={() => setOpen(false)} />
      </DialogContent>
    </Dialog>
  )
}
