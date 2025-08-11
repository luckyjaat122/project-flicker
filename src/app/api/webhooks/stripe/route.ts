import { NextRequest, NextResponse } from 'next/server'
import { stripe } from '@/lib/stripe'
import { getSupabaseAdmin } from '@/lib/supabase/admin'

export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'

export async function POST(req: NextRequest) {
  const sig = req.headers.get('stripe-signature')
  const secret = process.env.STRIPE_WEBHOOK_SECRET
  if (!sig || !secret) return NextResponse.json({ error: 'No signature' }, { status: 400 })

  let event
  try {
    const buf = await req.text()
    event = stripe.webhooks.constructEvent(buf, sig, secret)
  } catch (err: any) {
    return NextResponse.json({ error: `Webhook Error: ${err.message}` }, { status: 400 })
  }

  try {
    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as any
      const sessionId = session.id as string
      const paymentIntent = session.payment_intent
      const supabaseAdmin = getSupabaseAdmin()
      await supabaseAdmin
        .from('orders')
        .update({ status: 'paid', metadata: { session, paymentIntent } })
        .eq('stripe_session_id', sessionId)
    }
  } catch (error) {
    return NextResponse.json({ received: true, error: String(error) }, { status: 200 })
  }

  return NextResponse.json({ received: true }, { status: 200 })
}