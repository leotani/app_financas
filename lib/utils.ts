import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

import type { Transaction } from "@/lib/types"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value)
}

export function formatDate(value: string) {
  return new Intl.DateTimeFormat("pt-BR").format(new Date(`${value}T00:00:00`))
}

function escapeCsvField(value: string) {
  if (/[",\n]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`
  }
  return value
}

export function transactionsToCsv(transactions: Transaction[]) {
  const header = ["Data", "Descrição", "Categoria", "Tipo", "Valor"]
  const rows = transactions.map((t) => [
    formatDate(t.date),
    t.description,
    t.category,
    t.type === "receita" ? "Receita" : "Despesa",
    t.amount.toFixed(2).replace(".", ","),
  ])

  return [header, ...rows]
    .map((row) => row.map((field) => escapeCsvField(String(field))).join(","))
    .join("\n")
}

export function downloadCsv(filename: string, csvContent: string) {
  const blob = new Blob([`﻿${csvContent}`], { type: "text/csv;charset=utf-8;" })
  const url = URL.createObjectURL(blob)
  const link = document.createElement("a")
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}
