import { Plus } from "lucide-react"

import { Button } from "@/components/ui/button"
import { ExportCsvButton } from "@/components/transactions/export-csv-button"
import { TransactionDialog } from "@/components/transactions/transaction-dialog"
import { TransactionFilters } from "@/components/transactions/transaction-filters"
import { TransactionTable } from "@/components/transactions/transaction-table"
import { listTransactions } from "@/lib/actions/transactions"
import type { Category, TransactionFilters as Filters } from "@/lib/types"

interface TransacoesPageProps {
  searchParams: Promise<{
    month?: string
    year?: string
    category?: string
    search?: string
  }>
}

export default async function TransacoesPage({ searchParams }: TransacoesPageProps) {
  const params = await searchParams
  const now = new Date()

  const filters: Filters = {
    year: params.year ? Number(params.year) : now.getFullYear(),
    month: params.month ? Number(params.month) : undefined,
    category: params.category as Category | undefined,
    search: params.search,
  }

  const transactions = await listTransactions(filters)

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Transações</h1>
          <p className="text-muted-foreground">Gerencie suas receitas e despesas.</p>
        </div>
        <div className="flex items-center gap-2">
          <ExportCsvButton transactions={transactions} />
          <TransactionDialog
            trigger={
              <Button>
                <Plus className="size-4" /> Nova transação
              </Button>
            }
          />
        </div>
      </div>

      <TransactionFilters />

      <TransactionTable transactions={transactions} />
    </div>
  )
}
