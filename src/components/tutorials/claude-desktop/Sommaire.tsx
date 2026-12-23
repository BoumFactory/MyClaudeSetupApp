'use client'

import { useRef } from 'react'
import { CheckCircle, ChevronDown } from 'lucide-react'
import { ProgressBar } from '@/components/tutorials/ProgressBar'
import { useTutorialProgress } from '@/contexts/TutorialProgressContext'
import { SECTIONS_GUIDE_DESKTOP } from '@/data/claude-desktop-guide'

function Contenu({ onChoix }: { onChoix?: () => void }) {
  const { isCompleted } = useTutorialProgress()
  const faites = SECTIONS_GUIDE_DESKTOP.filter((s) => isCompleted(s.id)).length

  return (
    <div className="space-y-4">
      <ol className="space-y-1">
        {SECTIONS_GUIDE_DESKTOP.map((section, i) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              onClick={onChoix}
              className="flex items-start gap-2 rounded-md px-2 py-1.5 text-sm text-gray-200 transition-colors hover:bg-white/10"
            >
              {isCompleted(section.id) ? (
                <CheckCircle className="mt-0.5 w-4 h-4 shrink-0 text-green-400" aria-label="Fait" />
              ) : (
                <span className="w-4 shrink-0 text-center font-semibold text-emerald-300">{i + 1}</span>
              )}
              {section.titre}
            </a>
          </li>
        ))}
      </ol>
      <div className="space-y-2 px-2">
        <p className="text-sm text-gray-300">{faites} sur {SECTIONS_GUIDE_DESKTOP.length} sections faites</p>
        <ProgressBar parcoursId="claude-desktop" showLabel={false} />
      </div>
    </div>
  )
}

/** Sommaire du guide : repliable sur petit écran, collant à partir de lg. */
export function Sommaire() {
  const repli = useRef<HTMLDetailsElement>(null)

  return (
    <nav aria-label="Sommaire du guide" className="min-w-0 lg:sticky lg:top-20 lg:self-start">
      <details ref={repli} className="group glass-card rounded-xl p-4 lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between font-semibold text-white">
          Sommaire <ChevronDown className="w-5 h-5 transition-transform group-open:rotate-180" />
        </summary>
        <div className="pt-3">
          <Contenu onChoix={() => { if (repli.current) repli.current.open = false }} />
        </div>
      </details>
      <div className="glass-card hidden max-h-[calc(100vh-6rem)] overflow-y-auto rounded-xl p-4 lg:block">
        <p className="px-2 pb-2 font-semibold text-white">Sommaire</p>
        <Contenu />
      </div>
    </nav>
  )
}
