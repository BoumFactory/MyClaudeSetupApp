import type { Metadata } from 'next'
import { SquareTerminal } from 'lucide-react'
import { TutorialTracker } from '@/components/analytics/PageTracker'
import { Breadcrumb } from '@/components/layout/Breadcrumb'
import { Lien } from '@/components/tutorials/claude-desktop/ui'
import { SectionEcran, SectionInstaller, SectionProjet } from '@/components/tutorials/codex/SectionsDemarrer'
import { SectionChats, SectionContexte, SectionDicter, SectionDonnees, SectionSkills } from '@/components/tutorials/codex/SectionsTravailler'
import { GUIDE_DESKTOP_URL } from '@/data/claude-desktop-guide'
import { GUIDE_CODEX_URL, SECTIONS_GUIDE_CODEX } from '@/data/codex-guide'

export const metadata: Metadata = {
  title: 'L\'application Codex, en images | Tutoriels',
  description:
    'Prendre en main Codex dans l\'application ChatGPT pour préparer ses cours : projet relié à ses dossiers, autorisations, un chat par tâche, compactage, skills et AGENTS.md.',
}

export default function GuideCodexPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <TutorialTracker slug="guide-codex" title="L'application Codex, en images" />
      <Breadcrumb
        items={[
          { label: 'Claude Code', href: '/claude-code' },
          { label: 'Tutoriels', href: '/claude-code/tutorials' },
          { label: 'Codex', href: GUIDE_CODEX_URL },
        ]}
      />
      <header className="space-y-4 text-center">
        <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-600 to-slate-800">
          <SquareTerminal className="h-8 w-8 text-white" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-white">L'application Codex, en images</h1>
        <p className="text-lg text-gray-300">
          Vous avez un compte ChatGPT ? Codex peut lui aussi travailler dans vos dossiers de cours. Les bonnes habitudes sont
          les mêmes qu'avec Claude ; les boutons changent de place.
        </p>
        <p className="text-gray-300">
          Vous n'avez encore rien choisi ? Le parcours conseillé reste le{' '}
          <Lien href={GUIDE_DESKTOP_URL}>guide Claude Desktop</Lien>, plus complet. Interface relevée en décembre 2026.
        </p>
      </header>

      <nav aria-label="Sommaire du guide" className="glass-card rounded-xl p-5">
        <p className="mb-3 font-semibold text-white">Sommaire</p>
        <ol className="grid gap-x-6 gap-y-1 sm:grid-cols-2">
          {SECTIONS_GUIDE_CODEX.map(({ id, titre }, i) => (
            <li key={id}>
              <a href={`#${id}`} className="flex gap-2 rounded-md px-2 py-1.5 text-gray-200 transition-colors hover:bg-white/10">
                <span className="w-4 font-semibold text-emerald-300">{i + 1}</span> {titre}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <SectionInstaller />
      <SectionEcran />
      <SectionProjet />
      <SectionChats />
      <SectionContexte />
      <SectionSkills />
      <SectionDicter />
      <SectionDonnees />
    </div>
  )
}
