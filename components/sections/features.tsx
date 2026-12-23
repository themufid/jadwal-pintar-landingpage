import Link from 'next/link'

import { featureGroups } from '@/config/content'

/** Ringkasan fitur dalam bentuk roster: satu baris per kelompok. */
export function FeaturesSection() {
  return (
    <section className="bg-kertas">
      <div className="mx-auto max-w-6xl px-5 py-20 lg:py-28">
        <h2 className="text-4xl sm:text-5xl">Isi aplikasinya</h2>
        <div className="mt-12 border-t-2 border-papan">
          {featureGroups.map((g) => (
            <div key={g.id} className="grid gap-4 border-b border-garis py-8 md:grid-cols-[15rem_1fr] md:gap-10">
              <h3 className="text-xl">
                <Link href={`/fitur#${g.id}`} className="underline decoration-garis decoration-2 underline-offset-4 hover:decoration-papan">{g.title}</Link>
              </h3>
              <ul className="grid gap-x-10 gap-y-4 sm:grid-cols-2">
                {g.items.map((it) => (
                  <li key={it.name} className="leading-relaxed">
                    <strong className="block">{it.name}</strong>
                    <span className="text-redup">{it.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
