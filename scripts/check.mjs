/* eslint-disable no-console */
import Stripe from 'stripe'
import { createClient } from '@supabase/supabase-js'

const stripeKey = process.env.STRIPE_SECRET_KEY
const supaUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supaAnon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!stripeKey) console.warn('Missing STRIPE_SECRET_KEY')
if (!supaUrl) console.warn('Missing NEXT_PUBLIC_SUPABASE_URL')
if (!supaAnon) console.warn('Missing NEXT_PUBLIC_SUPABASE_ANON_KEY')

if (stripeKey) {
  const stripe = new Stripe(stripeKey, { apiVersion: '2024-06-20' })
  const balance = await stripe.balance.retrieve().catch(() => null)
  console.log('Stripe balance accessible:', !!balance)
}

if (supaUrl && supaAnon) {
  const supabase = createClient(supaUrl, supaAnon)
  const { error } = await supabase.from('products').select('id').limit(1)
  console.log('Supabase products query ok:', !error)
}