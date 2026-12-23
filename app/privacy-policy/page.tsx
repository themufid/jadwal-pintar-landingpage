import type { Metadata } from 'next'
import Link from 'next/link'

import { ContactInline } from '@/components/contact-inline'
import { LegalPage } from '@/components/page-header'
import { legalUpdated, siteConfig } from '@/config/site'

export const metadata: Metadata = { title: 'Kebijakan privasi', description: 'Data apa yang disimpan, dikirim, dan dibagikan oleh aplikasi Jadwal Pintarku.' }

export default function PrivacyPage() {
  return (
    <LegalPage title="Kebijakan privasi" updated={legalUpdated}>
      <h2>Ringkasan</h2>
      <ul>
        <li>Data yang kamu isi di aplikasi disimpan di HP kamu.</li>
        <li>Data baru dikirim ke cloud bila kamu login dan memakai cadangan cloud.</li>
        <li>Aplikasi menampilkan iklan Google AdMob. Google menerima data tertentu dari perangkat untuk menampilkan iklan.</li>
        <li>Kami tidak menjual isi jadwal, tugas, nilai, atau catatan kamu.</li>
      </ul>
      <p>Kebijakan ini berlaku untuk aplikasi Android Jadwal Pintarku (com.hin.schedule) dan situs {siteConfig.baseUrl.replace('https://', '')}, yang dikelola oleh {siteConfig.developer}, {siteConfig.company} (“kami”).</p>

      <h2>1. Data yang disimpan di perangkat</h2>
      <p>Jadwal, tugas, to-do, target, ujian, nilai, presensi, catatan skripsi, materi, foto, piket, catatan ibadah, poin, profil, dan pengaturan disimpan di penyimpanan aplikasi pada HP kamu. Kami tidak dapat melihat data ini.</p>

      <h2>2. Data bila kamu login</h2>
      <p>Login bersifat opsional. Bila kamu login, layanan Google Firebase memproses:</p>
      <ul>
        <li>alamat email dan ID pengguna, serta nama dan foto akun bila tersedia;</li>
        <li>salinan data aplikasi pada bagian 1 saat fitur cadangan cloud dipakai. Foto tidak ikut dikirim.</li>
      </ul>
      <p>Data ini dipakai untuk menyediakan akun dan cadangan kamu.</p>

      <h2>3. Iklan</h2>
      <p>Aplikasi menggunakan Google AdMob. Google dapat mengumpulkan dan memakai ID iklan, alamat IP (yang dapat menunjukkan perkiraan lokasi), informasi perangkat, interaksi dengan iklan, dan data diagnostik untuk menayangkan iklan, mengukurnya, dan mencegah penyalahgunaan. Lihat <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">cara Google memakai data dari aplikasi mitranya</a>.</p>
      <p>Kamu dapat menghapus atau mengatur ulang ID iklan di pengaturan Android. Di wilayah yang mewajibkannya, aplikasi meminta persetujuan terkait iklan.</p>

      <h2>4. Izin aplikasi</h2>
      <ul>
        <li><strong>Notifikasi</strong>, untuk pengingat jadwal, tugas, ujian, dan timer.</li>
        <li><strong>Internet</strong>, untuk iklan, login, cadangan cloud, dan pembaruan aplikasi.</li>
      </ul>
      <p>Aplikasi hanya membaca foto atau file yang kamu pilih sendiri. Aplikasi tidak meminta izin lokasi, kontak, kamera, atau mikrofon.</p>

      <h2>5. Pembaruan aplikasi</h2>
      <p>Aplikasi dapat memeriksa dan mengunduh pembaruan melalui layanan Expo. Layanan ini menerima informasi teknis seperti alamat IP, versi aplikasi, dan jenis sistem operasi.</p>

      <h2>6. Situs web</h2>
      <p>Situs ini memakai Vercel Web Analytics untuk menghitung kunjungan secara gabungan, tanpa cookie. Lihat <Link href="/cookie-policy">kebijakan cookie</Link>.</p>

      <h2>7. Berbagi data</h2>
      <p>Data dibagikan kepada penyedia layanan yang disebut di atas (Google, Expo, dan Vercel) sesuai fungsinya, atau bila diwajibkan oleh hukum. Penyedia tersebut dapat memproses data di luar Indonesia.</p>

      <h2>8. Penyimpanan dan penghapusan</h2>
      <p>Data di perangkat tersimpan sampai kamu menghapusnya atau menghapus aplikasi. Akun dan cadangan cloud tersimpan sampai kamu meminta penghapusan. Caranya ada di halaman <Link href="/data-deletion">hapus akun dan data</Link>.</p>

      <h2>9. Hak kamu</h2>
      <p>Kamu dapat meminta akses, perbaikan, salinan, atau penghapusan data pribadi, serta menarik persetujuan, dengan menghubungi kami.</p>

      <h2>10. Anak-anak</h2>
      <p>Anak di bawah umur sebaiknya memakai aplikasi dengan pendampingan orang tua atau wali. Bila anak Anda membuat akun tanpa izin, hubungi kami untuk menghapusnya.</p>

      <h2>11. Keamanan</h2>
      <p>Tidak ada penyimpanan atau pengiriman data yang sepenuhnya aman. Jaga kunci layar HP dan simpan file backup di tempat yang aman.</p>

      <h2>12. Perubahan</h2>
      <p>Perubahan kebijakan ditampilkan di halaman ini beserta tanggal pembaruannya.</p>

      <h2>13. Kontak</h2>
      <p>{siteConfig.company}, {siteConfig.address}. <ContactInline />.</p>

      <div lang="en">
        <h2>English summary</h2>
        <p>Your schedules, tasks, grades, photos and other entries are stored on your device. If you choose to sign in, Google Firebase processes your email, account ID and a copy of your app data (without photos) to provide backup. The app shows Google AdMob ads, which may use the advertising ID, IP address, device information and ad interactions. The app checks for updates through Expo. To request access or deletion, contact us: <ContactInline />.</p>
      </div>
    </LegalPage>
  )
}
