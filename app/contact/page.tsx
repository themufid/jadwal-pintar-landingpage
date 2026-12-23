import type { Metadata } from 'next'
import Link from 'next/link'

import { ContactForm } from '@/components/contact-form'
import { PageHeader } from '@/components/page-header'
import { siteConfig } from '@/config/site'

export const metadata: Metadata = { title: 'Kontak', description: 'Hubungi tim Jadwal Pintarku.' }

export default function ContactPage() {
  const link = 'font-bold text-papan underline underline-offset-4'
  return (
    <>
      <PageHeader title="Hubungi kami">Ada masalah, pertanyaan, atau ide fitur? Kirim pesan ke tim {siteConfig.developer}.</PageHeader>
      <div className="mx-auto grid max-w-6xl gap-14 px-5 py-16 lg:grid-cols-[1.4fr_1fr]">
        <ContactForm />
        <dl className="h-fit space-y-6 rounded-2xl bg-kertas p-7 leading-relaxed">
          {siteConfig.email ? (
            <div>
              <dt className="font-extrabold">Email</dt>
              <dd><a className={link} href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></dd>
            </div>
          ) : null}
          <div>
            <dt className="font-extrabold">WhatsApp</dt>
            <dd><a className={link} href={`https://wa.me/${siteConfig.whatsapp}`} target="_blank" rel="noopener noreferrer">{siteConfig.phoneDisplay}</a></dd>
          </div>
          <div>
            <dt className="font-extrabold">Jam layanan</dt>
            <dd>{siteConfig.hours}</dd>
          </div>
          <div>
            <dt className="font-extrabold">Alamat</dt>
            <dd>{siteConfig.company}<br />{siteConfig.address}</dd>
          </div>
          <div>
            <dt className="font-extrabold">Hapus akun</dt>
            <dd>Ikuti langkah di halaman <Link className={link} href="/data-deletion">hapus akun dan data</Link>.</dd>
          </div>
        </dl>
      </div>
    </>
  )
}
