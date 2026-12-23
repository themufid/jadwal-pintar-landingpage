import QRCode from 'react-qr-code'

import { PlayButton } from '@/components/play-button'
import { siteConfig } from '@/config/site'

export function DownloadSection() {
  return (
    <section id="unduh" className="bg-papan text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-[1fr_auto] lg:py-24">
        <div>
          <h2 className="max-w-[16ch] text-4xl leading-tight sm:text-6xl">Siapkan jadwal minggu ini</h2>
          <p className="mt-5 max-w-[48ch] text-lg leading-relaxed text-kapur">
            Gratis di Google Play, untuk Android. Versi terbaru {siteConfig.appVersion}. Aplikasi berisi iklan.
          </p>
          <PlayButton className="mt-8" />
        </div>
        <div className="hidden w-60 text-center md:block">
          <div className="rounded-2xl bg-white p-5">
            <QRCode value={siteConfig.playStoreUrl} size={200} fgColor="#12301f" className="h-auto w-full" title="Kode QR menuju Google Play" />
          </div>
          <p className="mt-4 font-semibold">Pindai dengan kamera HP</p>
        </div>
      </div>
    </section>
  )
}
