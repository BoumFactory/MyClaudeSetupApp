import type { ReactNode } from 'react'
import { Clock } from 'lucide-react'
import { SECTIONS_GUIDE_DESKTOP } from '@/data/claude-desktop-guide'
import { BoutonFait } from './BoutonFait'

/** Cadre commun : titre, description et durée viennent de src/data/claude-desktop-guide.ts. */
export function Section({ id, children }: { id: string; children: ReactNode }) {
  const index = SECTIONS_GUIDE_DESKTOP.findIndex((s) => s.id === id)
  const section = SECTIONS_GUIDE_DESKTOP[index]

  return (
    <section id={id} aria-labelledby={`${id}-titre`} className="glass-card scroll-mt-24 rounded-xl p-5 md:p-8 space-y-5">
      <header className="flex items-start gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-700 text-lg font-bold text-white">
          {index + 1}
        </span>
        <div className="min-w-0 space-y-1">
          <h2 id={`${id}-titre`} className="text-2xl md:text-3xl font-bold text-white">{section.titre}</h2>
          <p className="text-gray-300">
            {section.description}
            <span className="ml-3 inline-flex items-center gap-1 text-sm text-emerald-300">
              <Clock className="w-3.5 h-3.5" /> {section.duree}
            </span>
          </p>
        </div>
      </header>
      {children}
      <BoutonFait id={id} />
    </section>
  )
}
