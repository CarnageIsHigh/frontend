import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { TrafficTracker } from "../components/traffic-tracker"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "VOID | Streetwear Collection",
  description: "Premium streetwear and graphic tees. Curated collection of exclusive designs.",
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: "#f5f5f7",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} antialiased`}>
        <TrafficTracker />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
