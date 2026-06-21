import { redirect } from "next/navigation"
import { Wallet } from "lucide-react"

import { createClient } from "@/lib/supabase/server"
import { SidebarNav } from "@/components/nav/sidebar-nav"
import { MobileNav } from "@/components/nav/mobile-nav"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createClient()
  const { data } = await supabase.auth.getUser()

  if (!data.user) {
    redirect("/login")
  }

  return (
    <div className="flex min-h-svh">
      <aside className="hidden w-64 flex-col border-r p-4 md:flex">
        <div className="mb-6 flex items-center gap-2 px-3 font-semibold">
          <Wallet className="size-5 text-primary" />
          Finanças
        </div>
        <SidebarNav />
      </aside>

      <div className="flex flex-1 flex-col">
        <header className="flex h-14 items-center gap-3 border-b px-4 md:hidden">
          <MobileNav />
          <span className="flex items-center gap-2 font-semibold">
            <Wallet className="size-5 text-primary" />
            Finanças
          </span>
        </header>

        <main className="flex-1 p-4 sm:p-6 md:p-8">{children}</main>
      </div>
    </div>
  )
}
