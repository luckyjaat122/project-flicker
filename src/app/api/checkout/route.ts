import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { getSupabaseAdmin } from '@/lib/supabase/admin'

export async function POST(req: NextRequest) {
  try {
    const { items } = await req.json()
    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: 'Invalid cart' }, { status: 400 })
    }

    const currency = items[0]?.currency || 'USD'
    const line_items = items.map((i: any) => ({
      price_data: {
        currency,
        product_data: { name: i.title },
        unit_amount: i.price_cents,
      },
      quantity: i.quantity,
    }))

    const total_cents = items.reduce((s: number, i: any) => s + i.price_cents * i.quantity, 0)

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      payment_method_types: ['card'],
      success_url: `${req.nextUrl.origin}/account`,
      cancel_url: `${req.nextUrl.origin}/cart`,
      line_items,
    })

    const supabaseAdmin = getSupabaseAdmin()
    const { error } = await supabaseAdmin.from('orders').insert({
      user_id: null,
      items,
      total_cents,
      currency,
      status: 'draft',
      stripe_session_id: session.id,
    })
    if (error) throw error

    return NextResponse.json({ url: session.url })
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Internal error' }, { status: 500 })
  }
}