export const siteConfig = {
  name: 'Jadwal Pintarku',
  tagline: 'Atur jadwal lebih pintar, hidup lebih teratur.',
  description:
    'Aplikasi Android gratis untuk siswa dan mahasiswa: jadwal pelajaran dan kuliah, tugas, ujian, presensi, nilai dan IPK, serta timer fokus. Bisa dipakai tanpa internet.',
  baseUrl: 'https://jadwal.hinaitech.com',

  /** Satu-satunya sumber tautan unduh. Semua tombol dan kode QR memakai ini. */
  playStoreUrl: 'https://play.google.com/store/apps/details?id=com.hin.schedule',
  appVersion: '1.1.0',

  developer: 'HINAI Tech',
  company: 'PT Heroic Inovasi Nusantara',
  /** Diisi lewat variabel lingkungan NEXT_PUBLIC_CONTACT_EMAIL (lihat README). */
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? '',
  whatsapp: '6282144237914',
  phoneDisplay: '+62 821 4423 7914',
  hours: 'Senin sampai Jumat, 09.00–18.00 WIB',
  address: 'Jalan Trisnomaju III, Negerikaton, Pesawaran, Lampung, Indonesia',
  instagram: 'https://instagram.com/hinaitech',
  github: 'https://github.com/HINAI-tech',

  navigation: [
    { label: 'Fitur', href: '/fitur' },
    { label: 'Bantuan', href: '/help-center' },
    { label: 'Yang baru', href: '/changelog' },
    { label: 'Kontak', href: '/contact' },
  ],

  footerLinks: [
    {
      title: 'Aplikasi',
      links: [
        { label: 'Semua fitur', href: '/fitur' },
        { label: 'Yang baru', href: '/changelog' },
        { label: 'Unduh', href: '/#unduh' },
      ],
    },
    {
      title: 'Bantuan',
      links: [
        { label: 'Pusat bantuan', href: '/help-center' },
        { label: 'Hubungi kami', href: '/contact' },
        { label: 'Hapus akun dan data', href: '/data-deletion' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Kebijakan privasi', href: '/privacy-policy' },
        { label: 'Syarat dan ketentuan', href: '/terms-conditions' },
        { label: 'Kebijakan cookie', href: '/cookie-policy' },
        { label: 'Penafian', href: '/disclaimer' },
      ],
    },
  ],
}

export const legalUpdated = '23 Desember 2026'
