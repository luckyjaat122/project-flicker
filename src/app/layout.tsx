import './globals.css'
import type { Metadata } from 'next'
import { ReactNode } from 'react'

export const metadata: Metadata = {
  title: 'Flicking — Wear Your Vibe',
  description: 'Neon-driven streetwear store with a 3D vibe',
  openGraph: {
    title: 'Flicking — Wear Your Vibe',
    description: 'Neon-driven streetwear store with a 3D vibe',
    type: 'website'
  },
  icons: [{ rel: 'icon', url: '/favicon.ico' }]
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-charcoal text-white antialiased">
        {children}
      </body>
    </html>
  )
}