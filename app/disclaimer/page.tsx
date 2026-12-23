import type { Metadata } from 'next'

import { LegalPage } from '@/components/page-header'
import { legalUpdated } from '@/config/site'

export const metadata: Metadata = { title: 'Penafian', description: 'Batasan informasi yang ditampilkan Jadwal Pintarku.' }

export default function DisclaimerPage() {
  return (
    <LegalPage title="Penafian" updated={legalUpdated}>
      <h2>Alat bantu pribadi</h2>
      <p>Jadwal Pintarku membantu mencatat dan mengingatkan. Aplikasi ini bukan sistem resmi sekolah atau kampus mana pun.</p>
      <h2>Nilai dan IPK</h2>
      <p>Hasil hitungan bergantung pada data yang kamu masukkan. Skala nilai tiap kampus bisa berbeda. Gunakan transkrip resmi untuk keputusan akademik.</p>
      <h2>Pengingat</h2>
      <p>Notifikasi dapat terlambat atau tidak muncul karena pengaturan baterai, mode senyap, atau izin di HP. Jangan mengandalkannya sebagai satu-satunya pengingat untuk hal penting.</p>
      <h2>Iklan dan tautan luar</h2>
      <p>Iklan di aplikasi disediakan pihak ketiga. Kami tidak mendukung atau menjamin produk yang diiklankan.</p>
      <h2>Gambar di situs ini</h2>
      <p>Tangkapan layar memakai nama dan data contoh. Tampilan di HP kamu dapat sedikit berbeda.</p>
    </LegalPage>
  )
}
