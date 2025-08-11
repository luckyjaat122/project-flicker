import type { ReactNode } from 'react'

export default function Template({ children }: { children: ReactNode }) {
  return <div className="pt-16">{children}</div>
}