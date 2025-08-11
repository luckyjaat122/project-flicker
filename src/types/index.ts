export type Product = {
  id: string
  title: string
  slug: string
  description: string
  price_cents: number
  currency: string
  sizes: string[]
  colors: string[]
  images: string[]
  inventory: number
  model_url?: string | null
  created_at?: string
  updated_at?: string
}

export type CartItem = {
  productId: string
  title: string
  price_cents: number
  currency: string
  image: string
  size?: string
  color?: string
  quantity: number
  slug: string
}

export type Order = {
  id: string
  user_id: string | null
  items: CartItem[]
  total_cents: number
  currency: string
  status: 'draft' | 'paid' | 'fulfilled' | 'cancelled'
  stripe_session_id?: string | null
  created_at?: string
  updated_at?: string
}