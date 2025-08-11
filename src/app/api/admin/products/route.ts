import { NextRequest, NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase/admin'

function isAdmin(req: NextRequest) {
  const emails = (process.env.ADMIN_EMAILS || '').split(',').map((s) => s.trim()).filter(Boolean)
  const ids = (process.env.ADMIN_USER_IDS || '').split(',').map((s) => s.trim()).filter(Boolean)
  // If no admin env configured, allow (dev mode convenience)
  if (emails.length === 0 && ids.length === 0) return true
  const adminHeaderEmail = req.headers.get('x-admin-email') || ''
  const adminHeaderId = req.headers.get('x-admin-id') || ''
  return (emails.length && emails.includes(adminHeaderEmail)) || (ids.length && ids.includes(adminHeaderId))
}

export async function GET(req: NextRequest) {
  if (!isAdmin(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const supabaseAdmin = getSupabaseAdmin()
  const { data, error } = await supabaseAdmin.from('products').select('*').order('created_at', { ascending: false })
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ products: data })
}

export async function POST(req: NextRequest) {
  if (!isAdmin(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const body = await req.json()
  const payload = { currency: 'USD', sizes: [], colors: [], images: [], inventory: 10, ...body }
  const supabaseAdmin = getSupabaseAdmin()
  const { data, error } = await supabaseAdmin.from('products').insert(payload).select('*').single()
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ product: data })
}