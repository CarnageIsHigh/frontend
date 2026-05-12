import type { ReactNode } from "react"
import { AdminAuthGuard } from "@/components/admin-auth-guard"

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen bg-background">
      <AdminAuthGuard>{children}</AdminAuthGuard>
    </main>
  )
}
