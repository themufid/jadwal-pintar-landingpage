import type { Metadata } from 'next'

import { PageHeader } from '@/components/page-header'
import { changelog } from '@/config/content'

export const metadata: Metadata = { title: 'Yang baru', description: 'Riwayat perubahan aplikasi Jadwal Pintarku.' }

export default function ChangelogPage() {
  return (
    <>
      <PageHeader title="Yang baru">Perubahan di setiap versi aplikasi.</PageHeader>
      <div className="mx-auto max-w-6xl px-5 py-16">
        {changelog.map((c) => (
          <section key={c.version} className="mb-16 grid gap-6 border-t-2 border-papan pt-6 md:grid-cols-[14rem_1fr]">
            <div>
              <h2 className="text-3xl">{c.version}</h2>
              <p className="mt-1 text-redup">{c.date}</p>
            </div>
            <div className="space-y-8">
              {c.groups.map((g) => (
                <div key={g.title}>
                  <h3 className="text-xl">{g.title}</h3>
                  <ul className="mt-3 max-w-[65ch] list-disc space-y-1.5 pl-6 leading-relaxed marker:text-papan">
                    {g.items.map((i) => <li key={i}>{i}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  )
}
