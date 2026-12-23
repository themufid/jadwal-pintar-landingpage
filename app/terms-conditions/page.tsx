import type { Metadata } from 'next'
import Link from 'next/link'

import { ContactInline } from '@/components/contact-inline'
import { LegalPage } from '@/components/page-header'
import { legalUpdated, siteConfig } from '@/config/site'

export const metadata: Metadata = { title: 'Syarat dan ketentuan', description: 'Syarat penggunaan aplikasi Jadwal Pintarku.' }

export default function TermsPage() {
  return (
    <LegalPage title="Syarat dan ketentuan" updated={legalUpdated}>
      <h2>1. Persetujuan</h2>
      <p>Dengan memasang atau memakai Jadwal Pintarku, kamu menyetujui syarat ini. Bila tidak setuju, jangan gunakan aplikasi. Bila kamu belum dewasa menurut hukum, gunakan aplikasi dengan izin orang tua atau wali.</p>
      <h2>2. Izin penggunaan</h2>
      <p>Kami memberi kamu izin terbatas, tidak eksklusif, dan dapat dicabut untuk memakai aplikasi bagi keperluan pribadi dan pendidikan. Kamu tidak boleh:</p>
      <ul>
        <li>mengubah, membongkar, atau merekayasa balik aplikasi, kecuali diizinkan hukum;</li>
        <li>menyewakan atau menjual aplikasi;</li>
        <li>mengganggu layanan atau mencoba masuk ke akun orang lain;</li>
        <li>memakai aplikasi untuk melanggar hukum.</li>
      </ul>
      <h2>3. Isi buatan kamu</h2>
      <p>Jadwal, catatan, foto, dan isi lain tetap milik kamu. Bila kamu memakai cadangan cloud, kamu mengizinkan kami menyimpan dan memproses isi tersebut hanya untuk menyediakan fitur itu.</p>
      <h2>4. Cadangan data</h2>
      <p>Data tersimpan di HP kamu, sehingga kamu bertanggung jawab membuat backup. Data bisa hilang bila HP rusak, hilang, atau aplikasi dihapus.</p>
      <h2>5. Iklan dan layanan pihak ketiga</h2>
      <p>Aplikasi gratis dan menampilkan iklan pihak ketiga. Isi iklan dan situs yang dituju menjadi tanggung jawab pengiklan.</p>
      <h2>6. Ketepatan informasi</h2>
      <p>Pengingat, hitungan IPK, dan rekap kehadiran adalah alat bantu. Periksa kembali jadwal, nilai, dan aturan resmi dari sekolah atau kampus. Lihat <Link href="/disclaimer">penafian</Link>.</p>
      <h2>7. Batas tanggung jawab</h2>
      <p>Aplikasi disediakan sebagaimana adanya. Sejauh diizinkan hukum, kami tidak bertanggung jawab atas kerugian tidak langsung akibat penggunaan aplikasi, termasuk pengingat yang terlambat atau data yang hilang.</p>
      <h2>8. Penghentian</h2>
      <p>Kamu dapat berhenti kapan saja dengan menghapus aplikasi. Kami dapat menangguhkan akun cloud yang melanggar syarat ini.</p>
      <h2>9. Perubahan</h2>
      <p>Syarat yang diperbarui berlaku sejak ditampilkan di halaman ini.</p>
      <h2>10. Hukum yang berlaku</h2>
      <p>Syarat ini tunduk pada hukum Republik Indonesia.</p>
      <h2>11. Kontak</h2>
      <p>{siteConfig.company}. <ContactInline />.</p>
    </LegalPage>
  )
}
