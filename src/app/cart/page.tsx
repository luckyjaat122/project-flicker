"use client"
import Nav from '@/components/Nav'
import { useCart } from '@/store/cart'
import Image from 'next/image'
import { cloudinaryLoader } from '@/lib/cloudinary'

export default function CartPage() {
  const { items, setQuantity, removeItem, clear } = useCart()
  const total = items.reduce((sum, i) => sum + i.price_cents * i.quantity, 0)

  async function checkout() {
    const res = await fetch('/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items })
    })
    if (!res.ok) return alert('Checkout failed')
    const { url } = await res.json()
    window.location.href = url
  }

  return (
    <main>
      <Nav />
      <section className="mx-auto max-w-5xl px-6 pt-24">
        <h1 className="mb-6 text-3xl font-bold">Cart</h1>
        {items.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <div className="space-y-4">
            {items.map((item) => (
              <div key={`${item.productId}-${item.size}-${item.color}`} className="flex items-center gap-4 rounded-xl bg-white/5 p-3 ring-1 ring-white/10">
                <div className="relative h-20 w-16 overflow-hidden rounded-md">
                  <Image src={item.image} alt={item.title} fill loader={cloudinaryLoader as any} className="object-cover" />
                </div>
                <div className="flex-1">
                  <div className="font-medium">{item.title}</div>
                  <div className="text-sm text-white/70">{item.size} {item.color}</div>
                </div>
                <input type="number" min={1} value={item.quantity} onChange={(e) => setQuantity(item.productId, parseInt(e.target.value||'1', 10))} className="w-16 rounded-md bg-white/10 px-2 py-1 text-right" />
                <div className="w-24 text-right">${(item.price_cents/100 * item.quantity).toFixed(2)}</div>
                <button onClick={() => removeItem(item.productId)} className="text-sm text-white/70 hover:text-white">Remove</button>
              </div>
            ))}
            <div className="flex items-center justify-between pt-4">
              <button onClick={clear} className="text-sm text-white/70 hover:text-white">Clear</button>
              <div className="text-xl font-semibold">Total: ${(total/100).toFixed(2)}</div>
            </div>
            <button onClick={checkout} className="mt-4 w-full rounded-full bg-neonBlue px-6 py-3 font-medium text-black">Checkout</button>
          </div>
        )}
      </section>
    </main>
  )
}