"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"

export function AdminToolbar() {
  const router = useRouter()

  const handleSignOut = () => {
    localStorage.removeItem("admin-auth")
    router.push("/admin/login")
  }

  return (
    <div className="flex items-center justify-end">
      <Button variant="outline" onClick={handleSignOut} className="text-sm">
        Sign Out
      </Button>
    </div>
  )
}
