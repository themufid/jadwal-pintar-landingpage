import type { Metadata } from 'next'
import Link from 'next/link'

import { LegalPage } from '@/components/page-header'
import { legalUpdated } from '@/config/site'

export const metadata: Metadata = { title: 'Kebijakan cookie', description: 'Penggunaan cookie di situs Jadwal Pintarku.' }

export default function CookiePage() {
  return (
    <LegalPage title="Kebijakan cookie" updated={legalUpdated}>
      <h2>Situs ini tidak memasang cookie</h2>
      <p>Kami tidak memakai cookie iklan maupun cookie pelacak di situs ini.</p>
      <h2>Statistik kunjungan</h2>
      <p>Kami memakai Vercel Web Analytics untuk mengetahui jumlah kunjungan, halaman yang dibuka, negara, dan jenis perangkat. Layanan ini bekerja tanpa cookie dan hasilnya kami lihat secara gabungan.</p>
      <h2>Tautan ke situs lain</h2>
      <p>Google Play, WhatsApp, Instagram, dan GitHub memakai cookie menurut kebijakan masing-masing setelah kamu membukanya.</p>
      <h2>Aplikasi Android</h2>
      <p>Aplikasi tidak memakai cookie situs, tetapi iklan di dalamnya memakai ID iklan. Penjelasannya ada di <Link href="/privacy-policy">kebijakan privasi</Link>.</p>
    </LegalPage>
  )
}
