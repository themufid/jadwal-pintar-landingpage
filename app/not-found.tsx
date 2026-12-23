import Link from 'next/link'

import { PageHeader } from '@/components/page-header'

export default function NotFound() {
  return (
    <>
      <PageHeader title="Halaman ini tidak ada di jadwal">Tautannya mungkin salah ketik atau sudah dipindah.</PageHeader>
      <div className="mx-auto flex max-w-6xl flex-wrap gap-x-8 gap-y-3 px-5 py-14 text-lg font-bold text-papan">
        <Link href="/" className="underline underline-offset-4">Ke beranda</Link>
        <Link href="/help-center" className="underline underline-offset-4">Ke pusat bantuan</Link>
      </div>
    </>
  )
}
