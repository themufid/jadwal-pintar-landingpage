import type { Metadata } from 'next'
import Link from 'next/link'

import { FaqList } from '@/components/faq-list'
import { PageHeader } from '@/components/page-header'
import { faqs } from '@/config/content'

export const metadata: Metadata = { title: 'Pusat bantuan', description: 'Jawaban seputar jadwal, pengingat, backup, dan akun di Jadwal Pintarku.' }

export default function HelpPage() {
  const groups = [...new Set(faqs.map((f) => f.group))]
  return (
    <>
      <PageHeader title="Pusat bantuan">Ketuk pertanyaan untuk membuka jawabannya.</PageHeader>
      <div className="mx-auto max-w-6xl px-5 py-16">
        {groups.map((g) => (
          <section key={g} className="mb-14 grid gap-6 lg:grid-cols-[1fr_2.4fr]">
            <h2 className="text-2xl">{g}</h2>
            <FaqList items={faqs.filter((f) => f.group === g)} />
          </section>
        ))}
        <p className="rounded-2xl bg-kertas p-6 text-lg">
          Belum terjawab? <Link href="/contact" className="font-bold text-papan underline underline-offset-4">Hubungi kami</Link> dan sertakan tipe HP serta versi aplikasi.
        </p>
      </div>
    </>
  )
}
