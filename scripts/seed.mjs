/* eslint-disable no-console */
import { createClient } from '@supabase/supabase-js'

const url = process.env.NEXT_PUBLIC_SUPABASE_URL
const key = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!url || !key) {
  console.error('Missing Supabase envs')
  process.exit(1)
}

const supabase = createClient(url, key)

const sample = [
  {
    title: 'Neon Hoodie — Pulse',
    slug: 'neon-hoodie-pulse',
    description: 'Soft fleece hoodie with neon pulse piping.',
    price_cents: 6900,
    currency: 'USD',
    sizes: ['S','M','L','XL'],
    colors: ['Black','Violet'],
    images: ['v1710000000/demo/hoodie1.jpg'],
    model_url: null,
    inventory: 25,
  },
  {
    title: 'Glow Tee — Spectrum',
    slug: 'glow-tee-spectrum',
    description: 'Lightweight tee with spectrum gradient print.',
    price_cents: 2900,
    currency: 'USD',
    sizes: ['S','M','L','XL'],
    colors: ['White','Black'],
    images: ['v1710000000/demo/tee1.jpg'],
    model_url: null,
    inventory: 50,
  },
  {
    title: 'Reflective Windbreaker — Prism',
    slug: 'reflective-windbreaker-prism',
    description: 'Water-resistant shell with reflective panels.',
    price_cents: 9900,
    currency: 'USD',
    sizes: ['S','M','L','XL'],
    colors: ['Cobalt','Charcoal'],
    images: ['v1710000000/demo/jacket1.jpg'],
    model_url: null,
    inventory: 10,
  },
  {
    title: 'Street Joggers — Flux',
    slug: 'street-joggers-flux',
    description: 'Tapered joggers with zipper pockets.',
    price_cents: 5900,
    currency: 'USD',
    sizes: ['S','M','L','XL'],
    colors: ['Black'],
    images: ['v1710000000/demo/joggers1.jpg'],
    model_url: null,
    inventory: 30,
  },
  {
    title: 'Cap — Haze',
    slug: 'cap-haze',
    description: 'Curved brim cap with neon underbill.',
    price_cents: 1900,
    currency: 'USD',
    sizes: [],
    colors: ['Black','Purple'],
    images: ['v1710000000/demo/cap1.jpg'],
    model_url: null,
    inventory: 100,
  },
  {
    title: 'Crewneck — Aurora',
    slug: 'crewneck-aurora',
    description: 'Brushed cotton crewneck with aurora appliqué.',
    price_cents: 6400,
    currency: 'USD',
    sizes: ['S','M','L','XL'],
    colors: ['Navy','Black'],
    images: ['v1710000000/demo/crewneck1.jpg'],
    model_url: null,
    inventory: 20,
  },
]

const { data, error } = await supabase.from('products').insert(sample).select('id, slug')
if (error) {
  console.error('Seed error', error)
  process.exit(1)
}
console.log('Seeded products:', data)