'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'

import { PlayButton } from '@/components/play-button'
import { siteConfig } from '@/config/site'
import { cn } from '@/lib/utils'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  return (
    <header className="sticky top-0 z-50 bg-papan-tua text-white">
      <a href="#isi" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-tinta">
        Langsung ke isi
      </a>
      <nav aria-label="Utama" className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-6 px-5">
        <Link href="/" className="flex items-center gap-3 text-lg font-extrabold tracking-tight" onClick={() => setOpen(false)}>
          <Image src="/logo.png" alt="" width={44} height={44} priority />
          {siteConfig.name}
        </Link>
        <div className="hidden items-center gap-8 md:flex">
          {siteConfig.navigation.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={pathname === n.href ? 'page' : undefined}
              className={cn('font-semibold text-kapur transition-colors hover:text-kuning', pathname === n.href && 'text-kuning')}
            >
              {n.label}
            </Link>
          ))}
          <PlayButton compact />
        </div>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu-hp" className="-mr-2 p-2 md:hidden">
          {open ? <X className="size-7" /> : <Menu className="size-7" />}
          <span className="sr-only">{open ? 'Tutup menu' : 'Buka menu'}</span>
        </button>
      </nav>
      {open && (
        <div id="menu-hp" className="border-t border-white/15 px-5 pb-6 pt-2 md:hidden">
          {siteConfig.navigation.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="block border-b border-white/10 py-4 text-lg font-semibold">
              {n.label}
            </Link>
          ))}
          <PlayButton className="mt-5 w-full" />
        </div>
      )}
    </header>
  )
}
