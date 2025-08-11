"use client"
import { getSupabaseClient } from '@/lib/supabase/client'
import Nav from '@/components/Nav'
import { useEffect, useState } from 'react'

export const dynamic = 'force-dynamic'

export default function AccountPage() {
  const [user, setUser] = useState<any>(null)
  const [orders, setOrders] = useState<any[]>([])

  useEffect(() => {
    const supabase = getSupabaseClient()
    supabase.auth.getUser().then(({ data }) => setUser(data.user))
  }, [])

  useEffect(() => {
    if (!user) return
    const supabase = getSupabaseClient()
    supabase.from('orders').select('*').eq('user_id', user.id).order('created_at', { ascending: false }).then(({ data }) => setOrders(data || []))
  }, [user])

  async function signIn() {
    const email = prompt('Enter email to sign in')
    const password = prompt('Enter password')
    if (!email || !password) return
    const supabase = getSupabaseClient()
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) alert(error.message)
    const { data } = await supabase.auth.getUser()
    setUser(data.user)
  }

  async function signOut() {
    const supabase = getSupabaseClient()
    await supabase.auth.signOut()
    setUser(null)
  }

  return (
    <main>
      <Nav />
      <section className="mx-auto max-w-4xl px-6 pt-24">
        <h1 className="text-3xl font-bold">Account</h1>
        {!user ? (
          <div className="mt-6">
            <button onClick={signIn} className="rounded-full bg-white/10 px-6 py-3">Sign in</button>
          </div>
        ) : (
          <div className="mt-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>Signed in as {user.email}</div>
              <button onClick={signOut} className="text-white/70 hover:text-white">Sign out</button>
            </div>
            <div>
              <h2 className="mb-3 text-xl font-semibold">Orders</h2>
              {orders.length === 0 ? (
                <p>No orders yet.</p>
              ) : (
                <ul className="space-y-3">
                  {orders.map((o) => (
                    <li key={o.id} className="rounded-xl bg-white/5 p-3 ring-1 ring-white/10">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium">Order {o.id.slice(0,8)}...</div>
                          <div className="text-sm text-white/70">{o.status} — ${(o.total_cents/100).toFixed(2)} {o.currency}</div>
                        </div>
                        <div className="text-sm text-white/60">{new Date(o.created_at).toLocaleString()}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}
      </section>
    </main>
  )
}