import { ArrowDownCircle, ArrowUpCircle, Wallet } from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn, formatCurrency } from "@/lib/utils"

interface SummaryCardsProps {
  totalReceitas: number
  totalDespesas: number
}

export function SummaryCards({ totalReceitas, totalDespesas }: SummaryCardsProps) {
  const saldo = totalReceitas - totalDespesas

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Receita Total
          </CardTitle>
          <ArrowUpCircle className="size-4 text-emerald-600" />
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-semibold text-emerald-600">
            {formatCurrency(totalReceitas)}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            Despesa Total
          </CardTitle>
          <ArrowDownCircle className="size-4 text-rose-600" />
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-semibold text-rose-600">{formatCurrency(totalDespesas)}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Saldo</CardTitle>
          <Wallet className="size-4 text-primary" />
        </CardHeader>
        <CardContent>
          <p
            className={cn(
              "text-2xl font-semibold",
              saldo >= 0 ? "text-foreground" : "text-rose-600"
            )}
          >
            {formatCurrency(saldo)}
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
