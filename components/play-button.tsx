import { siteConfig } from '@/config/site'
import { cn } from '@/lib/utils'

export function PlayButton({ className, compact }: { className?: string; compact?: boolean }) {
  return (
    <a
      href={siteConfig.playStoreUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'inline-flex items-center justify-center gap-2.5 rounded-xl bg-kuning font-bold text-tinta transition-colors hover:bg-white',
        compact ? 'h-11 px-4 text-sm' : 'h-14 px-6 text-lg',
        className
      )}
    >
      <svg viewBox="0 0 24 24" className={compact ? 'size-4' : 'size-5'} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M12 3v12m0 0 5-5m-5 5-5-5M4 20h16" />
      </svg>
      {compact ? 'Unduh' : 'Unduh di Google Play'}
    </a>
  )
}
