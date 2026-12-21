import type { Metadata } from 'next'
import Link from 'next/link'
import BeechwoodLogo from '@/components/BeechwoodLogo'

export const metadata: Metadata = {
  title: 'Beechwood.ai - Under Construction',
  robots: { index: false },
}

export default function UnderConstruction() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-[#0a0a0f] px-6 text-center">
      <BeechwoodLogo size={96} className="mb-10" />
      <h1 className="text-4xl sm:text-7xl md:text-8xl font-extrabold uppercase tracking-tight bg-gradient-to-r from-[#52b788] to-[#95d5b2] bg-clip-text text-transparent">
        Under Construction
      </h1>
      <Link
        href="/products/visual-counter"
        className="mt-12 text-lg text-[#95d5b2] underline underline-offset-4 hover:text-white transition-colors"
      >
        See Visual Counter →
      </Link>
    </main>
  )
}
