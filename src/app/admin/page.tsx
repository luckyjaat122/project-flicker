"use client"
import Nav from '@/components/Nav'
import { useEffect, useState } from 'react'

export default function AdminPage() {
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null)
  const [products, setProducts] = useState<any[]>([])

  useEffect(() => {
    fetch('/api/admin/products').then(async (r) => {
      if (r.status === 401) { setIsAdmin(false); return }
      setIsAdmin(true)
      const { products } = await r.json()
      setProducts(products)
    })
  }, [])

  async function createProduct() {
    const title = prompt('Title') || 'New Product'
    const slug = prompt('Slug') || title.toLowerCase().replace(/\s+/g, '-')
    const price_cents = Number(prompt('Price (cents)') || '5000')
    const res = await fetch('/api/admin/products', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ title, slug, price_cents, currency: 'USD', sizes: [], colors: [], images: [], description: '' }) })
    const { product } = await res.json()
    setProducts((p) => [product, ...p])
  }

  async function deleteProduct(id: string) {
    await fetch(`/api/admin/products/${id}`, { method: 'DELETE' })
    setProducts((p) => p.filter((x) => x.id !== id))
  }

  if (isAdmin === null) return (
    <main><Nav /><div className="pt-24 px-6">Loading...</div></main>
  )
  if (!isAdmin) return (
    <main><Nav /><div className="pt-24 px-6">Unauthorized</div></main>
  )
  return (
    <main>
      <Nav />
      <section className="mx-auto max-w-6xl px-6 pt-24">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-3xl font-bold">Admin</h1>
          <button onClick={createProduct} className="rounded-full bg-neonBlue px-4 py-2 text-black">New product</button>
        </div>
        <div className="space-y-3">
          {products.map((p) => (
            <div key={p.id} className="flex items-center justify-between rounded-xl bg-white/5 p-3 ring-1 ring-white/10">
              <div>
                <div className="font-medium">{p.title}</div>
                <div className="text-sm text-white/70">{p.slug} — ${(p.price_cents/100).toFixed(2)} {p.currency}</div>
              </div>
              <div className="flex items-center gap-3">
                <a href={`/product/${p.slug}`} className="text-sm text-neonBlue">View</a>
                <button onClick={() => deleteProduct(p.id)} className="text-sm text-white/70 hover:text-white">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}