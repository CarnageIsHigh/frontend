"use client"

import { useEffect, useState } from "react"
import { usePathname, useRouter } from "next/navigation"

export function AdminAuthGuard({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const isLoginPage = pathname === "/admin/login"
    const isAdminPath = pathname.startsWith("/admin") && !isLoginPage
    const isAuthenticated = localStorage.getItem("admin-auth") === "authenticated"

    if (isAdminPath && !isAuthenticated) {
      router.replace("/admin/login")
      return
    }

    setReady(true)
  }, [pathname, router])

  if (!ready) {
    return null
  }

  return <>{children}</>
}
