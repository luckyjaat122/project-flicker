"use client"
import { useState } from 'react'
import { useCart } from '@/store/cart'

export default function AddToCartClient({ product }: { product: any }) {
  const add = useCart((s) => s.addItem)
  const [size, setSize] = useState<string | undefined>()
  const [color, setColor] = useState<string | undefined>()

  const hasSizes = Array.isArray(product.sizes) && product.sizes.length > 0
  const hasColors = Array.isArray(product.colors) && product.colors.length > 0

  return (
    <div className="mt-6 space-y-4">
      {hasSizes && (
        <div>
          <label className="mb-2 block text-sm font-medium">Size</label>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((s: string) => (
              <button key={s} onClick={() => setSize(s)} className={`rounded-md px-3 py-1 text-sm ring-1 ${size===s? 'ring-neonBlue bg-white/10':'ring-white/10'}`}>{s}</button>
            ))}
          </div>
        </div>
      )}
      {hasColors && (
        <div>
          <label className="mb-2 block text-sm font-medium">Color</label>
          <div className="flex flex-wrap gap-2">
            {product.colors.map((c: string) => (
              <button key={c} onClick={() => setColor(c)} className={`rounded-md px-3 py-1 text-sm ring-1 ${color===c? 'ring-neonBlue bg-white/10':'ring-white/10'}`}>{c}</button>
            ))}
          </div>
        </div>
      )}
      <button
        onClick={() => add({
          productId: product.id,
          title: product.title,
          price_cents: product.price_cents,
          currency: product.currency,
          image: product.images?.[0] || '',
          quantity: 1,
          size,
          color,
          slug: product.slug,
        })}
        className="rounded-full bg-neonPurple px-6 py-3 font-medium shadow-neon hover:shadow-[0_0_30px_rgba(122,44,255,0.9)]"
      >
        Add to cart
      </button>
    </div>
  )
}