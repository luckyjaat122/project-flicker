import { NextRequest, NextResponse } from 'next/server'
import { getSupabaseAdmin } from '@/lib/supabase/admin'

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get('q')?.toLowerCase() || ''
  const supabaseAdmin = getSupabaseAdmin()
  const { data } = await supabaseAdmin.from('products').select('*')
  const products = (data || []).filter((p) => p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q))
  return NextResponse.json({ products })
}