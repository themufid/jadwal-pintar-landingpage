import Link from 'next/link'

import { Phone } from '@/components/phone'
import { siteConfig } from '@/config/site'

const SHOTS = [
  ['siswa-jadwal-timeline', 'Linimasa jadwal'],
  ['mhs-grades', 'Nilai dan IPK'],
  ['siswa-exams', 'Ujian'],
  ['siswa-gelap', 'Mode gelap'],
  ['mhs-thesis', 'Skripsi'],
  ['siswa-statistik', 'Statistik'],
  ['siswa-attendance', 'Presensi'],
  ['siswa-todo', 'To-do'],
]

export function GallerySection() {
  return (
    <section aria-labelledby="galeri" className="py-20 lg:py-28">
      <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-4 px-5">
        <div>
          <h2 id="galeri" className="text-4xl sm:text-5xl">Tampilan aslinya</h2>
          <p className="mt-3 text-lg text-redup">Tangkapan layar versi {siteConfig.appVersion} dengan data contoh.</p>
        </div>
        <Link href="/fitur" className="py-2 font-bold text-papan underline decoration-2 underline-offset-8">Lihat semua layar</Link>
      </div>
      <div tabIndex={0} role="region" aria-label="Galeri layar, geser ke samping" className="mt-10 flex snap-x snap-mandatory scroll-px-5 gap-6 overflow-x-auto px-5 pb-10 xl:scroll-px-[calc((100vw-72rem)/2+1.25rem)] xl:px-[calc((100vw-72rem)/2+1.25rem)]">
        {SHOTS.map(([src, caption]) => (
          <figure key={src} className="w-56 shrink-0 snap-start sm:w-64">
            <Phone screen={src} alt={`Layar ${caption}`} />
            <figcaption className="mt-4 text-center font-bold">{caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
