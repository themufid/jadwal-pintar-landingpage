import type { Metadata } from 'next'

import { ContactInline } from '@/components/contact-inline'
import { LegalPage } from '@/components/page-header'
import { legalUpdated } from '@/config/site'

export const metadata: Metadata = { title: 'Hapus akun dan data', description: 'Cara menghapus akun dan data Jadwal Pintarku.' }

export default function DeletionPage() {
  return (
    <LegalPage title="Hapus akun dan data" updated={legalUpdated}>
      <h2>Hapus data di HP</h2>
      <ol>
        <li>Buka Jadwal Pintarku.</li>
        <li>Buka Pengaturan.</li>
        <li>Pilih Hapus - Semua, lalu konfirmasi.</li>
      </ol>
      <p>Menghapus aplikasi juga menghapus data di HP. Tindakan ini tidak bisa dibatalkan, jadi buat backup dulu bila datanya masih diperlukan.</p>

      <h2>Hapus akun dan cadangan cloud</h2>
      <p>Bagian ini hanya untuk kamu yang pernah login di aplikasi.</p>
      <ol>
        <li>Hubungi kami: <ContactInline />.</li>
        <li>Tulis “Permintaan hapus akun Jadwal Pintarku” dan sebutkan email yang dipakai untuk login.</li>
        <li>Kami akan memastikan akun itu milik kamu sebelum menghapusnya. Jangan kirim kata sandi.</li>
      </ol>
      <h3>Yang dihapus</h3>
      <ul>
        <li>akun dan email login;</li>
        <li>profil dan cadangan data aplikasi di cloud.</li>
      </ul>
      <h3>Yang mungkin disimpan</h3>
      <p>Pesan permintaan dan catatan yang diwajibkan hukum, selama diperlukan.</p>

      <div lang="en">
        <h2>English</h2>
        <p>To delete your Jadwal Pintarku account and cloud backup, contact us (<ContactInline />) and state the email you use to sign in. We verify ownership, then delete the account, profile and cloud backup. Data on your phone can be deleted in Settings.</p>
      </div>
    </LegalPage>
  )
}
