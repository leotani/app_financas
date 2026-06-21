import Link from "next/link"
import {
  ArrowRight,
  Download,
  LayoutDashboard,
  ListChecks,
  PieChart,
  ShieldCheck,
  SlidersHorizontal,
  Wallet,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const FEATURES = [
  {
    icon: LayoutDashboard,
    title: "Dashboard consolidado",
    description:
      "Veja receitas, despesas e saldo do mês de forma clara, em cards diretos ao ponto.",
  },
  {
    icon: PieChart,
    title: "Gráfico por categoria",
    description: "Entenda para onde seu dinheiro está indo com um gráfico de pizza por categoria.",
  },
  {
    icon: ListChecks,
    title: "CRUD de transações",
    description: "Cadastre, edite e exclua receitas e despesas com poucos cliques.",
  },
  {
    icon: SlidersHorizontal,
    title: "Filtros e busca",
    description: "Filtre por mês, ano e categoria, ou busque por descrição rapidamente.",
  },
  {
    icon: Download,
    title: "Exportação em CSV",
    description: "Exporte as transações filtradas em .csv para analisar onde quiser.",
  },
  {
    icon: ShieldCheck,
    title: "Seus dados, só seus",
    description: "Autenticação com Supabase Auth e Row Level Security: cada um vê só os seus dados.",
  },
]

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      <header className="border-b">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2 font-semibold">
            <Wallet className="size-5 text-primary" />
            Finanças
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" render={<Link href="/login" />}>
              Entrar
            </Button>
            <Button render={<Link href="/signup" />}>Criar conta</Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-6 py-20 text-center sm:py-28">
          <h1 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
            Controle suas finanças pessoais de forma simples e visual
          </h1>
          <p className="max-w-xl text-lg text-muted-foreground">
            Registre receitas e despesas, organize por categoria e acompanhe seu saldo
            em um dashboard claro — sem planilhas, sem complicação.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button size="lg" render={<Link href="/signup" />}>
              Comece agora <ArrowRight className="size-4" />
            </Button>
            <Button size="lg" variant="outline" render={<Link href="/login" />}>
              Já tenho conta
            </Button>
          </div>
        </section>

        <section className="border-t bg-muted/30">
          <div className="mx-auto max-w-5xl px-6 py-16">
            <div className="mb-10 text-center">
              <h2 className="text-2xl font-semibold tracking-tight">Tudo o que você precisa</h2>
              <p className="mt-2 text-muted-foreground">
                Recursos pensados para quem quer organizar a vida financeira sem esforço.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {FEATURES.map((feature) => (
                <Card key={feature.title}>
                  <CardContent className="flex flex-col gap-2">
                    <feature.icon className="size-6 text-primary" />
                    <h3 className="font-medium">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-6">
        <div className="mx-auto max-w-5xl px-6 text-center text-sm text-muted-foreground">
          Finanças — projeto pessoal de controle financeiro.
        </div>
      </footer>
    </div>
  )
}
