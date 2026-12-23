'use client'

import { useState } from 'react'

import { Phone } from '@/components/phone'
import { daySlots } from '@/config/content'
import { cn } from '@/lib/utils'

const MODES = [
  { id: 'siswa', label: 'Siswa' },
  { id: 'mahasiswa', label: 'Mahasiswa' },
] as const

export function DaySection() {
  const [mode, setMode] = useState<'siswa' | 'mahasiswa'>('siswa')
  const [index, setIndex] = useState(1)
  const slots = daySlots[mode]
  const current = slots[index]
  // Di HP, gambar item sebelumnya menutup sehingga posisi bergeser. Jaga judul yang diketuk tetap terlihat.
  const pick = (i: number, el: HTMLElement) => {
    setIndex(i)
    requestAnimationFrame(() => {
      if (el.getBoundingClientRect().top < 80) el.scrollIntoView({ block: 'start', behavior: 'instant' })
    })
  }
  return (
    <section id="sehari" className="mx-auto max-w-6xl px-5 py-20 lg:py-28">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="max-w-[18ch] text-4xl leading-tight sm:text-5xl">Sehari bersama Jadwal Pintarku</h2>
        <div role="group" aria-label="Pilih mode" className="flex rounded-xl bg-kertas p-1.5">
          {MODES.map((m) => (
            <button
              key={m.id}
              type="button"
              aria-pressed={mode === m.id}
              onClick={() => setMode(m.id)}
              className={cn('h-11 rounded-lg px-5 font-bold transition-colors', mode === m.id ? 'bg-papan text-white' : 'text-redup hover:text-tinta')}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[1fr_22rem] lg:gap-20">
        <ol className="border-t border-garis">
          {slots.map((s, i) => {
            const active = i === index
            return (
              <li key={s.time} className="border-b border-garis">
                <button
                  type="button"
                  onClick={(e) => pick(i, e.currentTarget)}
                  aria-pressed={active}
                  className={cn('grid w-full grid-cols-[4.5rem_1fr] items-baseline gap-3 px-3 py-4 text-left transition-colors sm:grid-cols-[6rem_1fr] sm:px-5', active ? 'bg-kuning' : 'hover:bg-kertas')}
                >
                  <span className={cn('text-lg font-extrabold tabular-nums', active ? 'text-tinta' : 'text-papan')}>{s.time}</span>
                  <span>
                    <span className="block text-lg font-bold">{s.title}</span>
                    <span className={cn('mt-1 max-w-[52ch] leading-relaxed', active ? 'block' : 'hidden lg:block lg:text-redup')}>{s.body}</span>
                  </span>
                </button>
                {active && (
                  <div className="flex justify-center bg-kertas px-5 py-8 lg:hidden">
                    <Phone screen={s.screen} alt={s.alt} className="w-64 sm:w-72" />
                  </div>
                )}
              </li>
            )
          })}
        </ol>
        <div className="hidden lg:block" aria-live="polite">
          <Phone screen={current.screen} alt={current.alt} className="w-full" />
        </div>
      </div>
    </section>
  )
}
