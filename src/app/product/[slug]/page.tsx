import Nav from '@/components/Nav'
import ProductCarousel from '@/components/ProductCarousel'
import ModelViewer from '@/components/ModelViewer'
import { getSupabaseAdmin } from '@/lib/supabase/admin'
import { notFound } from 'next/navigation'
import AddToCartClient from './AddToCartClient'

export const dynamic = 'force-dynamic'
export const revalidate = 0

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const supabaseAdmin = getSupabaseAdmin()
  const { data: product } = await supabaseAdmin.from('products').select('*').eq('slug', params.slug).single()
  if (!product) return notFound()
  return (
    <main>
      <Nav />
      <section className="mx-auto max-w-7xl px-6 pt-24">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          <ProductCarousel images={product.images || []} />
          <div>
            <h1 className="text-3xl font-bold">{product.title}</h1>
            <p className="mt-2 text-white/70">{product.description}</p>
            <p className="mt-4 text-xl font-semibold">${(product.price_cents/100).toFixed(2)} {product.currency}</p>
            <AddToCartClient product={product} />
            {product.model_url && (
              <div className="mt-8">
                <ModelViewer url={product.model_url} />
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}