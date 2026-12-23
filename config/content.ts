/** Semua gambar di sini adalah tangkapan layar aplikasi versi 1.1.0 dengan data contoh. */

export interface DaySlot {
  time: string
  title: string
  body: string
  screen: string
  alt: string
}

export const daySlots: Record<'siswa' | 'mahasiswa', DaySlot[]> = {
  siswa: [
    { time: '06.30', title: 'Cek pelajaran hari ini', body: 'Jadwal seminggu tampil per hari, lengkap dengan guru dan ruang kelas.', screen: 'siswa-jadwal-weekly', alt: 'Layar jadwal mingguan siswa' },
    { time: '09.20', title: 'Tahu kelas yang sedang berjalan', body: 'Beranda menunjukkan pelajaran saat ini, sisa waktunya, dan deadline yang mendekat.', screen: 'siswa-beranda', alt: 'Layar beranda siswa dengan pelajaran yang sedang berlangsung' },
    { time: '10.15', title: 'Catat kehadiran', body: 'Pilih hadir, izin, sakit, atau alpa. Mapel dengan kehadiran di bawah 75% diberi tanda.', screen: 'siswa-attendance', alt: 'Layar presensi dan rekap kehadiran siswa' },
    { time: '12.00', title: 'Simpan tugas baru', body: 'Tulis tugas beserta deadline, foto, dan link. Atur pengingat sebelum waktunya habis.', screen: 'siswa-tasks', alt: 'Layar daftar tugas siswa' },
    { time: '19.30', title: 'Belajar dengan timer fokus', body: 'Pilih 15, 25, atau 50 menit. Timer tetap berjalan walau aplikasi ditutup.', screen: 'siswa-fokus', alt: 'Layar timer fokus' },
    { time: '21.00', title: 'Lihat apa yang menunggu', body: 'Kalender menggabungkan jadwal, ujian, tugas, target, dan to-do di satu tempat.', screen: 'siswa-kalender', alt: 'Layar kalender dengan agenda harian' },
  ],
  mahasiswa: [
    { time: '07.30', title: 'Cek kuliah hari ini', body: 'Setiap matkul mencatat kode, SKS, dosen, dan ruang.', screen: 'mhs-jadwal-weekly', alt: 'Layar jadwal kuliah mingguan' },
    { time: '09.20', title: 'Tahu kuliah yang sedang berjalan', body: 'Beranda menunjukkan sisa waktu kuliah dan tugas yang deadline-nya sudah dekat.', screen: 'mhs-beranda', alt: 'Layar beranda mahasiswa' },
    { time: '10.30', title: 'Jaga batas kehadiran', body: 'Rekap per matkul langsung terlihat, jadi kamu tahu matkul mana yang sudah di bawah 75%.', screen: 'mhs-attendance', alt: 'Layar presensi mahasiswa' },
    { time: '13.00', title: 'Hitung mundur ujian', body: 'UTS, UAS, praktik, dan sidang tampil berurutan dengan sisa harinya.', screen: 'mhs-exams', alt: 'Layar daftar ujian mahasiswa' },
    { time: '16.00', title: 'Lanjutkan skripsi', body: 'Centang tahapan sampai sidang, lalu catat arahan dosen pembimbing.', screen: 'mhs-thesis', alt: 'Layar pemantau skripsi' },
    { time: '20.00', title: 'Hitung IPK', body: 'IPS dan IPK dihitung otomatis. Masukkan target untuk tahu rata-rata yang masih dibutuhkan.', screen: 'mhs-grades', alt: 'Layar nilai dan simulasi target IPK' },
  ],
}

export interface FeatureGroup {
  id: string
  title: string
  intro: string
  items: { name: string; text: string }[]
  screens: { src: string; caption: string }[]
}

export const featureGroups: FeatureGroup[] = [
  {
    id: 'jadwal',
    title: 'Jadwal dan kalender',
    intro: 'Satu jadwal, dilihat dengan cara yang paling cocok untukmu.',
    items: [
      { name: 'Empat tampilan jadwal', text: 'Daftar, linimasa, kisi, dan mingguan.' },
      { name: 'Peringatan bentrok', text: 'Aplikasi memberi tahu bila dua jadwal bertabrakan.' },
      { name: 'Pengingat kelas', text: 'Dari 5 menit sampai 1 jam sebelum mulai.' },
      { name: 'Impor Excel dan CSV', text: 'Masukkan satu semester sekaligus. Contoh filenya bisa diunduh di aplikasi.' },
      { name: 'Ekspor PDF dan gambar', text: 'Cetak jadwal atau kirim ke grup kelas.' },
    ],
    screens: [
      { src: 'siswa-jadwal-timeline', caption: 'Linimasa' },
      { src: 'siswa-jadwal-weekly', caption: 'Mingguan' },
      { src: 'siswa-kalender', caption: 'Kalender' },
    ],
  },
  {
    id: 'belajar',
    title: 'Tugas dan belajar',
    intro: 'Dari dicatat sampai selesai.',
    items: [
      { name: 'Tugas', text: 'Deadline, foto soal, link, dan pengingat.' },
      { name: 'Ujian', text: 'Hitung mundur dengan pengingat H-1, H-3, atau H-7.' },
      { name: 'Timer fokus', text: 'Sesi 15, 25, atau 50 menit dengan waktu istirahat.' },
      { name: 'Target belajar', text: 'Pantau kemajuan setiap target yang kamu buat.' },
      { name: 'To-do harian', text: 'Daftar kecil untuk urusan hari ini.' },
      { name: 'Bank materi', text: 'Simpan catatan, foto, dan link per mapel.' },
    ],
    screens: [
      { src: 'siswa-tasks', caption: 'Tugas' },
      { src: 'siswa-exams', caption: 'Ujian' },
      { src: 'siswa-fokus', caption: 'Timer fokus' },
      { src: 'siswa-goals', caption: 'Target' },
      { src: 'siswa-todo', caption: 'To-do' },
    ],
  },
  {
    id: 'kuliah',
    title: 'Khusus mahasiswa',
    intro: 'Pilih mode Mahasiswa dan istilahnya ikut berubah: matkul, dosen, SKS.',
    items: [
      { name: 'Nilai dan IPK', text: 'IPS per semester, IPK, dan simulasi target.' },
      { name: 'Skripsi atau tugas akhir', text: 'Tahapan, target sidang, dan catatan bimbingan.' },
      { name: 'Kode matkul dan SKS', text: 'Tersimpan bersama jadwal kuliahmu.' },
    ],
    screens: [
      { src: 'mhs-grades', caption: 'Nilai dan IPK' },
      { src: 'mhs-thesis', caption: 'Skripsi' },
      { src: 'mhs-subjects', caption: 'Daftar matkul' },
    ],
  },
  {
    id: 'pantau',
    title: 'Pantau kemajuan',
    intro: 'Lihat perkembanganmu dari minggu ke minggu.',
    items: [
      { name: 'Presensi', text: 'Rekap kehadiran per mapel dengan tanda di bawah 75%.' },
      { name: 'Nilai', text: 'Rata-rata nilai per semester untuk siswa.' },
      { name: 'Statistik', text: 'Ringkasan jadwal, fokus, dan hari beruntun.' },
      { name: 'Poin dan reward', text: 'Kumpulkan poin, lalu tukar dengan hadiah buatan sendiri.' },
      { name: 'Ibadah dan piket', text: 'Catatan salat lima waktu dan jadwal piket kelas.' },
    ],
    screens: [
      { src: 'siswa-attendance', caption: 'Presensi' },
      { src: 'siswa-grades', caption: 'Nilai' },
      { src: 'siswa-statistik', caption: 'Statistik' },
    ],
  },
  {
    id: 'data',
    title: 'Datamu, di HP-mu',
    intro: 'Tidak perlu akun untuk memakai semua fitur di atas.',
    items: [
      { name: 'Tanpa internet', text: 'Data tersimpan di perangkat dan bisa dibuka kapan saja.' },
      { name: 'Backup satu file', text: 'Berisi semua data dan foto. Pulihkan di HP baru.' },
      { name: 'Cadangan cloud opsional', text: 'Hanya aktif bila kamu login.' },
      { name: 'Mode gelap', text: 'Lebih nyaman untuk belajar malam.' },
      { name: 'Dua bahasa', text: 'Indonesia dan Inggris.' },
    ],
    screens: [
      { src: 'siswa-gelap', caption: 'Mode gelap' },
      { src: 'siswa-beranda2', caption: 'Semua menu' },
    ],
  },
]

export const steps = [
  { title: 'Pasang dari Google Play', text: 'Gratis, untuk HP Android.' },
  { title: 'Pilih siswa atau mahasiswa', text: 'Istilah dan menunya menyesuaikan. Bisa diganti kapan saja.' },
  { title: 'Isi jadwal pertamamu', text: 'Ketik satu per satu atau impor dari Excel, lalu nyalakan pengingat.' },
]

export interface FaqItem {
  q: string
  a: string
  group: 'Umum' | 'Jadwal dan pengingat' | 'Data dan akun'
  home?: boolean
}

export const faqs: FaqItem[] = [
  { group: 'Umum', home: true, q: 'Apakah aplikasinya gratis?', a: 'Ya, semua fitur gratis. Aplikasi menampilkan iklan dari Google AdMob untuk membiayai pengembangannya.' },
  { group: 'Umum', home: true, q: 'Apakah harus membuat akun?', a: 'Tidak. Login hanya diperlukan bila kamu ingin menyimpan cadangan di cloud.' },
  { group: 'Umum', home: true, q: 'Apakah ada versi iPhone?', a: 'Belum. Saat ini Jadwal Pintarku tersedia untuk Android melalui Google Play.' },
  { group: 'Umum', q: 'Bagaimana cara mengganti mode siswa dan mahasiswa?', a: 'Buka tab Profil, lalu pilih Siswa atau Mahasiswa. Data kamu tidak hilang saat berganti mode.' },
  { group: 'Umum', q: 'Bagaimana cara mengganti bahasa atau tema?', a: 'Buka Pengaturan. Pilihan tema dan bahasa ada di bagian paling atas.' },
  { group: 'Jadwal dan pengingat', home: true, q: 'Bisakah jadwal diisi sekaligus dari Excel?', a: 'Bisa. Buka menu Impor di Beranda, unduh contoh filenya, isi, lalu pilih file tersebut. Format yang didukung adalah Excel dan CSV.' },
  { group: 'Jadwal dan pengingat', q: 'Kenapa pengingat tidak berbunyi?', a: 'Pastikan pengingat pada jadwal sudah dipilih. Lalu buka Pengaturan dan ketuk Aktifkan pengingat untuk memberi izin notifikasi. Di beberapa HP, matikan juga pembatasan baterai untuk Jadwal Pintarku.' },
  { group: 'Jadwal dan pengingat', q: 'Bagaimana cara membagikan jadwal?', a: 'Buka tab Jadwal, ketuk tombol bagikan, lalu pilih formatnya.' },
  { group: 'Data dan akun', home: true, q: 'Di mana data saya disimpan?', a: 'Di HP kamu. Data baru dikirim ke cloud bila kamu login dan memakai fitur cadangan. Foto tidak ikut dikirim ke cloud.' },
  { group: 'Data dan akun', home: true, q: 'Bagaimana cara pindah ke HP baru?', a: 'Di HP lama, ketuk ikon awan di Beranda, pilih Backup Lokal, dan simpan filenya. Di HP baru, buka menu yang sama, pilih Restore Lokal, lalu pilih file tersebut.' },
  { group: 'Data dan akun', q: 'Apakah data hilang kalau aplikasi dihapus?', a: 'Ya, data di HP ikut terhapus. Buat backup terlebih dahulu.' },
  { group: 'Data dan akun', q: 'Bagaimana cara menghapus data?', a: 'Buka Pengaturan lalu pilih Hapus - Semua. Untuk akun dan cadangan cloud, ikuti langkah di halaman Hapus akun dan data.' },
]

export const changelog = [
  {
    version: '1.1.0',
    date: 'Desember 2026',
    groups: [
      {
        title: 'Baru',
        items: [
          'Mode Mahasiswa dengan istilah matkul, dosen, dan SKS.',
          'Nilai dan IPK, termasuk simulasi target IPK.',
          'Pemantau skripsi atau tugas akhir dengan catatan bimbingan.',
          'Presensi per mapel atau matkul.',
          'Jadwal ujian dengan hitung mundur dan pengingat.',
          'Rangkuman data per mapel atau matkul.',
          'Peringatan saat dua jadwal bentrok.',
        ],
      },
      {
        title: 'Lebih baik',
        items: [
          'Kalender menampilkan tugas, ujian, target, dan to-do.',
          'Timer fokus tetap berjalan saat aplikasi ditutup.',
          'Backup berisi semua data dan foto.',
        ],
      },
    ],
  },
  {
    version: '1.0.0',
    date: 'Rilis pertama',
    groups: [{ title: 'Isi', items: ['Jadwal, tugas, to-do, target, timer fokus, bank materi, piket, ibadah, dan reward.'] }],
  },
]
