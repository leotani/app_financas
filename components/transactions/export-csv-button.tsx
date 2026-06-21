"use client"

import { Download } from "lucide-react"

import { Button } from "@/components/ui/button"
import type { Transaction } from "@/lib/types"
import { downloadCsv, transactionsToCsv } from "@/lib/utils"

export function ExportCsvButton({ transactions }: { transactions: Transaction[] }) {
  function handleExport() {
    const csv = transactionsToCsv(transactions)
    downloadCsv(`transacoes-${new Date().toISOString().slice(0, 10)}.csv`, csv)
  }

  return (
    <Button variant="outline" onClick={handleExport} disabled={transactions.length === 0}>
      <Download className="size-4" /> Exportar CSV
    </Button>
  )
}
