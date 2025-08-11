import Nav from '@/components/Nav'
import Hero3D from '@/components/Hero3D'
import ProductGrid from '@/components/ProductGrid'
import { getSupabaseAdmin } from '@/lib/supabase/admin'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const supabaseAdmin = getSupabaseAdmin()
  const { data } = await supabaseAdmin.from('products').select('*').limit(8)
  const products = data ?? []
  return (
    <main>
      <Nav />
      <Hero3D />
      <section id="shop" className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="mb-6 text-2xl font-bold">Featured</h2>
        <ProductGrid products={products as any} />
      </section>
    </main>
  )
}