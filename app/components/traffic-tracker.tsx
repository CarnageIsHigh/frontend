"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"

export function TrafficTracker() {
  const pathname = usePathname()

  useEffect(() => {
    if (!pathname) return

    const payload = {
      path: pathname,
      referrer: document.referrer,
      userAgent: navigator.userAgent,
    }

    fetch("/api/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).catch(() => {
      // Ignore tracking failures
    })
  }, [pathname])

  return null
}
