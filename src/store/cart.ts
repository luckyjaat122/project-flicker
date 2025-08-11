"use client"
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartItem } from '@/types'

export type CartState = {
  items: CartItem[]
  addItem: (item: CartItem) => void
  removeItem: (productId: string, variant?: string) => void
  clear: () => void
  setQuantity: (productId: string, quantity: number, variant?: string) => void
}

export const useCart = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => {
        const key = `${item.productId}:${item.size ?? ''}:${item.color ?? ''}`
        const existingIndex = get().items.findIndex(
          (i) => `${i.productId}:${i.size ?? ''}:${i.color ?? ''}` === key
        )
        if (existingIndex >= 0) {
          const copy = [...get().items]
          copy[existingIndex] = { ...copy[existingIndex], quantity: copy[existingIndex].quantity + item.quantity }
          set({ items: copy })
        } else {
          set({ items: [...get().items, item] })
        }
      },
      removeItem: (productId, _variant) => set({ items: get().items.filter((i) => i.productId !== productId) }),
      clear: () => set({ items: [] }),
      setQuantity: (productId, quantity) => set({ items: get().items.map((i) => (i.productId === productId ? { ...i, quantity } : i)) }),
    }),
    { name: 'flicking-cart' }
  )
)