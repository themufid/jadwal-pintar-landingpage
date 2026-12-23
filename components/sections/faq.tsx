import Link from 'next/link'

import { FaqList } from '@/components/faq-list'
import { faqs } from '@/config/content'

export function FAQSection() {
  return (
    <section id="faq" className="bg-kertas">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 lg:grid-cols-[1fr_1.7fr] lg:py-28">
        <div>
          <h2 className="text-4xl sm:text-5xl">Yang sering ditanyakan</h2>
          <p className="mt-4 text-lg text-redup">
            Jawaban lainnya ada di <Link href="/help-center" className="font-bold text-papan underline underline-offset-4">pusat bantuan</Link>.
          </p>
        </div>
        <FaqList items={faqs.filter((f) => f.home)} />
      </div>
    </section>
  )
}
