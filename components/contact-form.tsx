'use client'

import { useState } from 'react'

import { siteConfig } from '@/config/site'

const TOPICS = ['Pertanyaan umum', 'Lapor masalah', 'Saran fitur', 'Hapus akun dan data']
const field = 'mt-2 block w-full rounded-xl border-2 border-garis bg-white px-4 py-3 text-base font-normal focus:border-papan'

/** Situs ini tidak punya server pesan: pesan dibuka di WhatsApp atau email milik pengirim. */
export function ContactForm() {
  const [name, setName] = useState('')
  const [topic, setTopic] = useState(TOPICS[0])
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const send = (via: 'wa' | 'email') => {
    if (!message.trim()) {
      setError('Tulis pesannya dulu.')
      document.getElementById('pesan')?.focus()
      return
    }
    setError('')
    const body = `${message.trim()}${name.trim() ? `\n\n${name.trim()}` : ''}`
    const subject = `Jadwal Pintarku: ${topic}`
    if (via === 'wa') window.open(`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(`${subject}\n\n${body}`)}`, '_blank', 'noopener')
    else window.location.href = `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <form onSubmit={(e) => { e.preventDefault(); send('wa') }} className="space-y-5" noValidate>
      <label className="block font-bold">
        Nama (opsional)
        <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={field} />
      </label>
      <label className="block font-bold">
        Topik
        <select value={topic} onChange={(e) => setTopic(e.target.value)} className={field}>
          {TOPICS.map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>
      <label className="block font-bold">
        Pesan
        <textarea id="pesan" rows={6} value={message} onChange={(e) => setMessage(e.target.value)} aria-invalid={!!error} aria-describedby="pesan-info" className={field} />
      </label>
      <p id="pesan-info" role={error ? 'alert' : undefined} className={error ? 'font-bold text-red-700' : 'text-redup'}>
        {error || `Pesanmu akan terbuka di WhatsApp${siteConfig.email ? ' atau aplikasi email' : ''}, lalu tinggal dikirim.`}
      </p>
      <div className="flex flex-wrap gap-3">
        <button type="submit" className="h-13 rounded-xl bg-papan px-6 font-bold text-white transition-colors hover:bg-papan-tua">Kirim lewat WhatsApp</button>
        {siteConfig.email ? (
          <button type="button" onClick={() => send('email')} className="h-13 rounded-xl border-2 border-papan px-6 font-bold text-papan transition-colors hover:bg-kertas">Kirim lewat email</button>
        ) : null}
      </div>
    </form>
  )
}
