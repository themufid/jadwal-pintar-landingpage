export function PageHeader({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="roster-lines bg-papan bg-[size:20%_4.5rem] text-white">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
        <h1 className="max-w-[20ch] text-4xl leading-tight sm:text-6xl">{title}</h1>
        {children ? <div className="mt-4 max-w-[58ch] text-lg leading-relaxed text-kapur">{children}</div> : null}
      </div>
    </div>
  )
}

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <>
      <PageHeader title={title}>Terakhir diperbarui {updated}</PageHeader>
      <div className="mx-auto max-w-6xl px-5 pb-20 pt-4">
        <div className="prose-legal">{children}</div>
      </div>
    </>
  )
}
