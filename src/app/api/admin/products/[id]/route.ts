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

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  if (!isAdmin(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const body = await req.json()
  const supabaseAdmin = getSupabaseAdmin()
  const { data, error } = await supabaseAdmin.from('products').update(body).eq('id', params.id).select('*').single()
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ product: data })
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  if (!isAdmin(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  const supabaseAdmin = getSupabaseAdmin()
  const { error } = await supabaseAdmin.from('products').delete().eq('id', params.id)
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json({ ok: true })
}