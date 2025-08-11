"use client"
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { useCart } from '@/store/cart'
import type { Product } from '@/types'
import { cloudinaryLoader } from '@/lib/cloudinary'

export default function ProductCard({ product }: { product: Product }) {
  const add = useCart((s) => s.addItem)
  const price = (product.price_cents / 100).toFixed(2)
  const image = product.images?.[0] || ''
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      className="group relative rounded-xl bg-white/5 p-3 ring-1 ring-white/10 backdrop-blur">
      <Link href={`/product/${product.slug}`} className="block overflow-hidden rounded-lg">
        {image && (
          <div className="relative aspect-[4/5] w-full">
            <Image
              src={image}
              alt={product.title}
              fill
              sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 300px"
              loader={cloudinaryLoader as any}
              className="object-cover transition-transform duration-300 group-hover:scale-[1.05]"
            />
          </div>
        )}
      </Link>
      <div className="mt-3 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold">
            <Link href={`/product/${product.slug}`}>{product.title}</Link>
          </h3>
          <p className="mt-1 text-xs text-white/70">${price} {product.currency}</p>
        </div>
        <button
          onClick={() => add({
            productId: product.id,
            title: product.title,
            price_cents: product.price_cents,
            currency: product.currency,
            image,
            quantity: 1,
            slug: product.slug,
          })}
          className="rounded-full bg-neonBlue/80 px-3 py-1 text-xs font-medium text-black hover:bg-neonBlue"
        >
          Quick add
        </button>
      </div>
    </motion.div>
  )
}