import Image from 'next/image'

import { cn } from '@/lib/utils'

/** Bingkai HP berisi tangkapan layar asli aplikasi (390 x 812). */
export function Phone({ screen, alt, className, priority }: { screen: string; alt: string; className?: string; priority?: boolean }) {
  const dark = screen.endsWith('gelap')
  return (
    <div className={cn('rounded-[2.6rem] bg-tinta p-2 shadow-[0_24px_50px_-18px_rgb(10_35_22/0.55)]', className)}>
      <div className={cn('overflow-hidden rounded-[2.1rem]', dark ? 'bg-[#0B1120]' : 'bg-[#F8FAFC]')}>
        <div className="flex h-7 items-center justify-center" aria-hidden>
          <span className="size-2.5 rounded-full bg-tinta ring-1 ring-white/10" />
        </div>
        <Image src={`/screens/${screen}.webp`} alt={alt} width={780} height={1624} priority={priority} className="block h-auto w-full" />
      </div>
    </div>
  )
}
