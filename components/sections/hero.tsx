import { Phone } from '@/components/phone'
import { PlayButton } from '@/components/play-button'
import { siteConfig } from '@/config/site'

/** Roster mingguan di papan tulis. */
const DAYS = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat']
const BLOCKS = [
  { d: 0, r: 0, n: 'Matematika', c: '#4F46E5', w: 1 },
  { d: 0, r: 1, n: 'B. Indonesia', c: '#DB2777', w: 1 },
  { d: 0, r: 2, n: 'Fisika', c: '#0369A1', w: 1 },
  { d: 1, r: 0, n: 'Kimia', c: '#34D399' },
  { d: 1, r: 1, n: 'Biologi', c: '#A3E635' },
  { d: 1, r: 2, n: 'B. Inggris', c: '#FBBF24' },
  { d: 1, r: 4, n: 'Basket', c: '#FB923C' },
  { d: 2, r: 0, n: 'Matematika', c: '#4F46E5', w: 1 },
  { d: 2, r: 1, n: 'Sejarah', c: '#7C3AED', w: 1 },
  { d: 3, r: 0, n: 'Fisika', c: '#0369A1', w: 1 },
  { d: 3, r: 1, n: 'Seni Budaya', c: '#E11D48', w: 1 },
  { d: 3, r: 3, n: 'Pramuka', c: '#FBBF24' },
  { d: 4, r: 0, n: 'PJOK', c: '#2DD4BF' },
  { d: 4, r: 1, n: 'Kimia', c: '#34D399' },
]

function Roster() {
  return (
    <div aria-hidden className="absolute inset-0 grid grid-cols-5 grid-rows-[3rem_repeat(5,1fr)] border border-white/20">
      {DAYS.map((d, i) => (
        <div key={d} style={{ gridColumn: i + 1, gridRow: 1 }} className="flex items-center justify-center border-b border-white/20 text-sm font-bold text-kapur sm:text-base">
          <span className="sm:hidden">{d.slice(0, 3)}</span>
          <span className="hidden sm:inline">{d}</span>
        </div>
      ))}
      {Array.from({ length: 25 }, (_, i) => (
        <div key={i} style={{ gridColumn: (i % 5) + 1, gridRow: Math.floor(i / 5) + 2 }} className="border-b border-r border-white/12" />
      ))}
      {BLOCKS.map((b) => (
        <div
          key={`${b.d}-${b.r}`}
          style={{ gridColumn: b.d + 1, gridRow: b.r + 2, background: b.c }}
          className={`m-1 overflow-hidden rounded-md p-1 text-[0.58rem] font-bold leading-tight sm:p-2.5 sm:text-sm ${b.w ? 'text-white' : 'text-tinta'}`}
        >
          {b.n}
        </div>
      ))}
    </div>
  )
}

export function HeroSection() {
  return (
    <section className="overflow-hidden bg-papan text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pt-12 lg:grid-cols-[1fr_1.15fr] lg:gap-10 lg:pt-16">
        <div className="lg:pb-16">
          <h1 className="text-[2.6rem] leading-[1.06] sm:text-6xl">{siteConfig.tagline}</h1>
          <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-kapur sm:text-xl">
            Jadwal kelas, tugas, ujian, presensi, dan nilai dalam satu aplikasi Android. Untuk siswa dan mahasiswa, gratis, dan tetap jalan tanpa internet.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <PlayButton />
            <a href="#sehari" className="py-2 font-bold underline decoration-2 underline-offset-8 hover:text-kuning">
              Lihat cara kerjanya
            </a>
          </div>
        </div>
        <div className="relative -mb-24 h-[33rem] sm:h-[40rem] lg:-mb-16 lg:h-[43rem]">
          <Roster />
          <div className="absolute inset-x-0 top-24 flex justify-center sm:top-20">
            <Phone screen="siswa-beranda" alt="Beranda Jadwal Pintarku menampilkan pelajaran yang sedang berlangsung, tugas, dan menu" priority className="w-60 sm:w-72" />
          </div>
        </div>
      </div>
    </section>
  )
}
