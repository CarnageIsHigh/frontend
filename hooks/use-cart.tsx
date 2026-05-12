"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { Product } from "@/lib/products"

interface CartItem extends Product {
  size: string
  quantity: number
}

interface CartStore {
  items: CartItem[]
  addItem: (product: Product & { size: string }) => void
  removeItem: (id: string, size: string) => void
  updateQuantity: (id: string, size: string, quantity: number) => void
  clearCart: () => void
  total: number
}

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      total: 0,

      addItem: (product) => {
        const { items } = get()
        const existingItem = items.find((item) => item.id === product.id && item.size === product.size)

        if (existingItem) {
          set({
            items: items.map((item) =>
              item.id === product.id && item.size === product.size ? { ...item, quantity: item.quantity + 1 } : item,
            ),
          })
        } else {
          set({ items: [...items, { ...product, quantity: 1 }] })
        }

        // Recalculate total
        const newItems = get().items
        set({ total: newItems.reduce((acc, item) => acc + item.price * item.quantity, 0) })
      },

      removeItem: (id, size) => {
        const { items } = get()
        const newItems = items.filter((item) => !(item.id === id && item.size === size))
        set({
          items: newItems,
          total: newItems.reduce((acc, item) => acc + item.price * item.quantity, 0),
        })
      },

      updateQuantity: (id, size, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id, size)
          return
        }

        const { items } = get()
        const newItems = items.map((item) => (item.id === id && item.size === size ? { ...item, quantity } : item))
        set({
          items: newItems,
          total: newItems.reduce((acc, item) => acc + item.price * item.quantity, 0),
        })
      },

      clearCart: () => set({ items: [], total: 0 }),
    }),
    {
      name: "cart-storage",
    },
  ),
)
