"use client"
import Image from 'next/image'
import { useState } from 'react'
import { cloudinaryLoader } from '@/lib/cloudinary'

export default function ProductCarousel({ images }: { images: string[] }) {
  const [index, setIndex] = useState(0)
  const current = images[index] || images[0]
  return (
    <div>
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-white/5 ring-1 ring-white/10">
        {current && (
          <Image
            src={current}
            alt="Product image"
            fill
            loader={cloudinaryLoader as any}
            sizes="(max-width: 768px) 90vw, 600px"
            className="object-cover"
          />
        )}
      </div>
      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-5 gap-2">
          {images.map((img, i) => (
            <button key={i} onClick={() => setIndex(i)} className={`relative aspect-square overflow-hidden rounded-md ring-1 ${i===index ? 'ring-neonBlue' : 'ring-white/10'}`}>
              <Image src={img} alt="thumb" fill loader={cloudinaryLoader as any} sizes="120px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}