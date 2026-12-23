import type { ReactNode } from 'react'
import { SECTIONS_GUIDE_CODEX, type IdSectionCodex } from '@/data/codex-guide'

/** Cadre d'une section : titre et numéro viennent de src/data/codex-guide.ts. */
export function SectionCodex({ id, children }: { id: IdSectionCodex; children: ReactNode }) {
  const index = SECTIONS_GUIDE_CODEX.findIndex((s) => s.id === id)
  return (
    <section id={id} aria-labelledby={`${id}-titre`} className="glass-card scroll-mt-24 rounded-xl p-5 md:p-8 space-y-5">
      <h2 id={`${id}-titre`} className="flex items-center gap-4 text-2xl md:text-3xl font-bold text-white">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-lg">{index + 1}</span>
        {SECTIONS_GUIDE_CODEX[index].titre}
      </h2>
      {children}
    </section>
  )
}
