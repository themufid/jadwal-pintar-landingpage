
import { siteConfig } from '@/config/site'

/** Email bila NEXT_PUBLIC_CONTACT_EMAIL diisi, selain itu WhatsApp. */
export function ContactInline() {
  return (
    <>
      {siteConfig.email ? <><a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>, </> : null}
      <a href={`https://wa.me/${siteConfig.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp {siteConfig.phoneDisplay}</a>
    </>
  )
}
