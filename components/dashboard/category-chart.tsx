"use client"

import { useState } from "react"
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, XAxis, YAxis } from "recharts"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { CATEGORY_COLORS } from "@/lib/constants"
import type { Category } from "@/lib/types"
import { cn, formatCurrency } from "@/lib/utils"

interface CategoryChartProps {
  data: { category: string; total: number }[]
  emptyMessage: string
}

export function CategoryChart({ data, emptyMessage }: CategoryChartProps) {
  const [view, setView] = useState<"pizza" | "barra">("pizza")

  const toggle = (
    <div className="flex gap-1 self-end rounded-full border p-1">
      <button
        type="button"
        onClick={() => setView("pizza")}
        className={cn(
          "rounded-full px-3 py-1 text-xs font-medium transition-colors",
          view === "pizza"
            ? "bg-muted text-foreground"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        Pizza
      </button>
      <button
        type="button"
        onClick={() => setView("barra")}
        className={cn(
          "rounded-full px-3 py-1 text-xs font-medium transition-colors",
          view === "barra"
            ? "bg-muted text-foreground"
            : "text-muted-foreground hover:text-foreground"
        )}
      >
        Barra
      </button>
    </div>
  )

  if (data.length === 0) {
    return (
      <div className="flex h-[280px] items-center justify-center text-sm text-muted-foreground">
        {emptyMessage}
      </div>
    )
  }

  const total = data.reduce((sum, item) => sum + item.total, 0)

  const chartConfig = data.reduce<ChartConfig>((acc, item) => {
    acc[item.category] = { label: item.category }
    return acc
  }, {})

  return (
    <div className="flex flex-col gap-4">
      <div className="flex justify-end">{toggle}</div>

      <ul className="flex flex-col gap-2">
        {data.map((item) => (
          <li key={item.category} className="flex items-center justify-between gap-3 text-sm">
            <span className="flex items-center gap-2">
              <span
                className="size-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: CATEGORY_COLORS[item.category as Category] }}
              />
              {item.category}
            </span>
            <span className="font-medium tabular-nums">
              {formatCurrency(item.total)}{" "}
              <span className="text-muted-foreground">
                ({((item.total / total) * 100).toFixed(0)}%)
              </span>
            </span>
          </li>
        ))}
      </ul>

      {view === "pizza" ? (
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square w-full max-w-[260px]"
        >
          <PieChart>
            <ChartTooltip
              content={
                <ChartTooltipContent
                  nameKey="category"
                  formatter={(value) => formatCurrency(Number(value))}
                />
              }
            />
            <Pie data={data} dataKey="total" nameKey="category" innerRadius={60} strokeWidth={2}>
              {data.map((entry) => (
                <Cell key={entry.category} fill={CATEGORY_COLORS[entry.category as Category]} />
              ))}
            </Pie>
          </PieChart>
        </ChartContainer>
      ) : (
        <ChartContainer config={chartConfig} className="max-h-[280px] w-full">
          <BarChart data={data} layout="vertical" margin={{ left: 16 }}>
            <CartesianGrid horizontal={false} />
            <XAxis type="number" hide />
            <YAxis
              dataKey="category"
              type="category"
              tickLine={false}
              axisLine={false}
              width={90}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  nameKey="category"
                  formatter={(value) => formatCurrency(Number(value))}
                />
              }
            />
            <Bar dataKey="total" radius={4}>
              {data.map((entry) => (
                <Cell key={entry.category} fill={CATEGORY_COLORS[entry.category as Category]} />
              ))}
            </Bar>
          </BarChart>
        </ChartContainer>
      )}
    </div>
  )
}
