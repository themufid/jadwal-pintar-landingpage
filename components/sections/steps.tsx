import { steps } from '@/config/content'

export function StepsSection() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-20 lg:pb-28">
      <h2 className="text-4xl sm:text-5xl">Mulai dalam tiga langkah</h2>
      <ol className="mt-10 grid gap-8 md:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s.title} className="border-t-4 border-papan pt-5">
            <span className="text-3xl font-extrabold text-papan">{i + 1}</span>
            <h3 className="mt-2 text-xl">{s.title}</h3>
            <p className="mt-2 max-w-[38ch] leading-relaxed text-redup">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
