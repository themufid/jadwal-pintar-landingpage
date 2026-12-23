import type { Metadata } from 'next'

import { PageHeader } from '@/components/page-header'
import { Phone } from '@/components/phone'
import { DownloadSection } from '@/components/sections/download'
import { featureGroups } from '@/config/content'
import { siteConfig } from '@/config/site'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Semua fitur',
  description: 'Semua fitur dan tampilan asli aplikasi Jadwal Pintarku untuk siswa dan mahasiswa.',
}

export default function FeaturesPage() {
  return (
    <>
      <PageHeader title="Semua fitur">Tangkapan layar di halaman ini diambil dari aplikasi versi {siteConfig.appVersion} dengan data contoh.</PageHeader>
      <nav aria-label="Kelompok fitur" className="border-b border-garis">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-x-7 px-5 py-3">
          {featureGroups.map((g) => (
            <a key={g.id} href={`#${g.id}`} className="py-2 font-bold text-papan hover:underline">{g.title}</a>
          ))}
        </div>
      </nav>
      {featureGroups.map((g, i) => (
        <section key={g.id} id={g.id} className={i % 2 ? 'bg-kertas' : undefined}>
          <div className="mx-auto max-w-6xl px-5 py-16 lg:py-24">
            <h2 className="text-3xl sm:text-5xl">{g.title}</h2>
            <p className="mt-3 text-lg text-redup">{g.intro}</p>
            <div className={cn('mt-10 grid gap-12', g.screens.length <= 3 && 'lg:grid-cols-[1fr_1.7fr] lg:gap-16')}>
              <ul className={cn('grid content-start gap-x-10 gap-y-5 sm:grid-cols-2', g.screens.length <= 3 ? 'lg:grid-cols-1' : 'lg:grid-cols-3')}>
                {g.items.map((it) => (
                  <li key={it.name} className="border-t border-garis pt-4 leading-relaxed">
                    <strong className="block text-lg">{it.name}</strong>
                    <span className="text-redup">{it.text}</span>
                  </li>
                ))}
              </ul>
              <div className={cn('grid grid-cols-2 content-start gap-x-4 gap-y-10 sm:grid-cols-3 sm:gap-x-8', g.screens.length > 3 && 'lg:grid-cols-5')}>
                {g.screens.map((s) => (
                  <figure key={s.src}>
                    <Phone screen={s.src} alt={`Layar ${s.caption}`} className="rounded-[1.7rem] p-1.5 [&>div]:rounded-[1.35rem]" />
                    <figcaption className="mt-3 text-center font-bold">{s.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}
      <DownloadSection />
    </>
  )
}
