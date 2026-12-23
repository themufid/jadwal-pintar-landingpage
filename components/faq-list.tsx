import type { FaqItem } from '@/config/content'

export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="border-t border-garis">
      {items.map((f) => (
        <details key={f.q} className="group border-b border-garis">
          <summary className="flex items-center justify-between gap-6 py-5 text-lg font-bold">
            {f.q}
            <span aria-hidden className="text-2xl font-normal text-papan transition-transform group-open:rotate-45">+</span>
          </summary>
          <p className="max-w-[65ch] pb-6 leading-relaxed text-redup">{f.a}</p>
        </details>
      ))}
    </div>
  )
}
