"use client"

import { useRouter, useSearchParams } from "next/navigation"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { MONTHS } from "@/lib/constants"

interface PeriodSelectProps {
  month: number
  year: number
}

export function PeriodSelect({ month, year }: PeriodSelectProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const years = Array.from({ length: 6 }, (_, i) => new Date().getFullYear() - 3 + i)

  function updateParam(key: string, value: string | null) {
    if (!value) return
    const params = new URLSearchParams(searchParams)
    params.set(key, value)
    router.push(`/dashboard?${params.toString()}`)
  }

  return (
    <div className="flex gap-2">
      <Select value={String(month)} onValueChange={(v) => updateParam("month", v)}>
        <SelectTrigger className="w-[150px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {MONTHS.map((label, index) => (
            <SelectItem key={label} value={String(index + 1)}>
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Select value={String(year)} onValueChange={(v) => updateParam("year", v)}>
        <SelectTrigger className="w-[100px]">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {years.map((y) => (
            <SelectItem key={y} value={String(y)}>
              {y}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}
