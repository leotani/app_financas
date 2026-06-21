import { CategoryChart } from "@/components/dashboard/category-chart"
import { PeriodSelect } from "@/components/dashboard/period-select"
import { SummaryCards } from "@/components/dashboard/summary-cards"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { listTransactions } from "@/lib/actions/transactions"

interface DashboardPageProps {
  searchParams: Promise<{ month?: string; year?: string }>
}

export default async function DashboardPage({ searchParams }: DashboardPageProps) {
  const params = await searchParams
  const now = new Date()
  const month = Number(params.month) || now.getMonth() + 1
  const year = Number(params.year) || now.getFullYear()

  const transactions = await listTransactions({ month, year })

  const totalReceitas = transactions
    .filter((t) => t.type === "receita")
    .reduce((sum, t) => sum + t.amount, 0)

  const totalDespesas = transactions
    .filter((t) => t.type === "despesa")
    .reduce((sum, t) => sum + t.amount, 0)

  function porCategoria(type: "receita" | "despesa") {
    const totals = transactions
      .filter((t) => t.type === type)
      .reduce<Record<string, number>>((acc, t) => {
        acc[t.category] = (acc[t.category] ?? 0) + t.amount
        return acc
      }, {})

    return Object.entries(totals)
      .map(([category, total]) => ({ category, total }))
      .sort((a, b) => b.total - a.total)
  }

  const despesasChartData = porCategoria("despesa")
  const receitasChartData = porCategoria("receita")

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Resumo do período selecionado.</p>
        </div>
        <PeriodSelect month={month} year={year} />
      </div>

      <SummaryCards totalReceitas={totalReceitas} totalDespesas={totalDespesas} />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Despesas por categoria</CardTitle>
          </CardHeader>
          <CardContent>
            <CategoryChart
              data={despesasChartData}
              emptyMessage="Nenhuma despesa no período selecionado."
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Receita por categoria</CardTitle>
          </CardHeader>
          <CardContent>
            <CategoryChart
              data={receitasChartData}
              emptyMessage="Nenhuma receita no período selecionado."
            />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
