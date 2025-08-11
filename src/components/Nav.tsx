"use client"
import Link from 'next/link'
import { motion } from 'framer-motion'
import Logo from './Logo'

export default function Nav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-black/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <Link href="/" aria-label="Flicking home" className="flex items-center gap-2">
          <Logo className="h-7 w-auto" />
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <Link href="/shop" className="hover:text-neonBlue">Shop</Link>
          <Link href="/account" className="hover:text-neonBlue">Account</Link>
          <Link href="/admin" className="hover:text-neonBlue">Admin</Link>
          <motion.a
            href="#shop"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="rounded-full bg-white/10 px-4 py-2 text-sm font-medium shadow-neon hover:shadow-[0_0_30px_rgba(122,44,255,0.9)]"
          >
            Shop Now
          </motion.a>
        </nav>
      </div>
    </header>
  )
}