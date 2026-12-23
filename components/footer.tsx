import Image from 'next/image'
import Link from 'next/link'

import { siteConfig } from '@/config/site'

export function Footer() {
  return (
    <footer className="bg-papan-tua text-kapur">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div>
          <Image src="/logo.png" alt="Logo Jadwal Pintarku" width={72} height={72} />
          <p className="mt-4 max-w-xs">
            Dibuat oleh {siteConfig.developer}, {siteConfig.company}.
          </p>
          <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-semibold">
            <a className="hover:text-kuning" href={siteConfig.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a className="hover:text-kuning" href={`https://wa.me/${siteConfig.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a className="hover:text-kuning" href={siteConfig.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          </p>
        </div>
        {siteConfig.footerLinks.map((g) => (
          <nav key={g.title} aria-label={g.title}>
            <p className="font-extrabold text-white">{g.title}</p>
            <ul className="mt-3 space-y-1">
              {g.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-block py-1.5 hover:text-kuning">{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <p className="mx-auto max-w-6xl px-5 pb-10 text-sm">
        © {new Date().getFullYear()} {siteConfig.company}. Google Play adalah merek dagang Google LLC.
      </p>
    </footer>
  )
}
