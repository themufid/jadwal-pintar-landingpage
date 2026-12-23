# Jadwal Pintarku: landing page

Situs https://jadwal.hinaitech.com untuk aplikasi Android Jadwal Pintarku. Dibuat dengan Next.js 16, React 19, dan Tailwind CSS v4.

## Menjalankan

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build    # cek sebelum deploy
```

## Email kontak

Email tidak ditulis di kode. Isi variabel lingkungan berikut di Vercel (Settings, Environment Variables), lalu deploy ulang:

```
NEXT_PUBLIC_CONTACT_EMAIL=alamat-email-dukungan
```

Untuk komputer sendiri, tulis baris yang sama di `.env.local`. Bila kosong, situs hanya menampilkan WhatsApp.

## Yang sering diubah

| Mau mengubah | Buka |
| --- | --- |
| Tautan Google Play, versi aplikasi, nomor, alamat | `config/site.ts` |
| Fitur, FAQ, riwayat versi, isi "Sehari" | `config/content.ts` |
| Tangkapan layar | `public/screens/` (WebP 780 x 1624) |
| Warna | `app/globals.css` |
| Gambar saat tautan dibagikan | `app/opengraph-image.png` |

`public/app-ads.txt` dibaca AdMob. Jangan dihapus.
