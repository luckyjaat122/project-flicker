import Nav from '@/components/Nav'
import ProductGrid from '@/components/ProductGrid'
import { getSupabaseAdmin } from '@/lib/supabase/admin'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export default async function ShopPage({ searchParams }: { searchParams?: Record<string, string> }) {
  const q = (searchParams?.q || '').toLowerCase()
  const supabaseAdmin = getSupabaseAdmin()
  const { data } = await supabaseAdmin.from('products').select('*')
  let products = data ?? []
  if (q) products = products.filter((p) => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q))
  return (
    <main>
      <Nav />
      <section className="mx-auto max-w-7xl px-6 pt-24">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h1 className="text-3xl font-bold">Shop</h1>
          <form>
            <input name="q" placeholder="Search products" defaultValue={q} className="rounded-md bg-white/10 px-3 py-2 text-sm outline-none ring-1 ring-white/10 placeholder:text-white/50" />
          </form>
        </div>
        <ProductGrid products={products as any} />
      </section>
    </main>
  )
}