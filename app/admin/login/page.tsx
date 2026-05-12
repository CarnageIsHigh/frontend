"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

const ADMIN_USERNAME = "admin"
const ADMIN_PASSWORD = "password123"

export default function AdminLoginPage() {
  const router = useRouter()
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const handleLogin = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      localStorage.setItem("admin-auth", "authenticated")
      router.push("/admin/dashboard")
    } else {
      setError("Invalid credentials. Please try again.")
    }
  }

  return (
    <main className="min-h-screen flex flex-col bg-background">
      <Header />
      <div className="flex-1 container mx-auto px-4 py-16">
        <div className="max-w-xl mx-auto glass rounded-3xl border border-white/10 p-10 shadow-xl">
          <h1 className="text-4xl font-bold text-foreground mb-3">Admin Sign In</h1>
          <p className="text-muted-foreground mb-8">
            Enter your admin credentials to access traffic, analytics, and purchase records.
          </p>

          <form className="space-y-6" onSubmit={handleLogin}>
            <div>
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                placeholder="admin"
              />
            </div>

            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="••••••••"
              />
            </div>

            {error ? <p className="text-sm text-destructive">{error}</p> : null}

            <Button type="submit" className="w-full py-4">
              Sign In
            </Button>
          </form>
        </div>
      </div>
      <Footer />
    </main>
  )
}
