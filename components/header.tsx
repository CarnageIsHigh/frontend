"use client"

import { useState } from "react"
import Link from "next/link"
import { ShoppingBag, Menu, X, Search } from "lucide-react"
import { useCart } from "@/hooks/use-cart"
import { CartDrawer } from "./cart-drawer"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const { items } = useCart()

  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0)

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-4 py-4 md:px-8">
        <nav className="glass rounded-2xl px-6 py-4 flex items-center justify-between max-w-7xl mx-auto">
          {/* Logo */}
          <Link href="/" className="flex flex-col items-start leading-none">
            <span className="text-2xl font-bold tracking-tight text-foreground">BadAsh</span>
            <span className="text-[10px] font-medium tracking-widest text-foreground/60 uppercase">Clothing</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors">
              Home
            </Link>
            <Link
              href="/collection"
              className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
            >
              Collection
            </Link>
            <Link
              href="/about"
              className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
            >
              About
            </Link>
            <Link
              href="/size-guide"
              className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
            >
              Size Guide
            </Link>
            <Link
              href="/admin/login"
              className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
            >
              Admin
            </Link>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-secondary rounded-xl transition-colors" aria-label="Search">
              <Search className="w-5 h-5 text-foreground/70" />
            </button>
            <button
              className="p-2 hover:bg-secondary rounded-xl transition-colors relative"
              onClick={() => setIsCartOpen(true)}
              aria-label="Open cart"
            >
              <ShoppingBag className="w-5 h-5 text-foreground/70" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-accent-foreground text-xs font-medium rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
            <button
              className="p-2 hover:bg-secondary rounded-xl transition-colors md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="glass rounded-2xl mt-2 p-6 md:hidden max-w-7xl mx-auto animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="flex flex-col gap-4">
              <Link
                href="/"
                className="text-lg font-medium text-foreground/80 hover:text-foreground transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/collection"
                className="text-lg font-medium text-foreground/80 hover:text-foreground transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Collection
              </Link>
              <Link
                href="/about"
                className="text-lg font-medium text-foreground/80 hover:text-foreground transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <Link
                href="/size-guide"
                className="text-lg font-medium text-foreground/80 hover:text-foreground transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Size Guide
              </Link>
              <Link
                href="/admin/login"
                className="text-lg font-medium text-foreground/80 hover:text-foreground transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Admin
              </Link>
            </div>
          </div>
        )}
      </header>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  )
}
