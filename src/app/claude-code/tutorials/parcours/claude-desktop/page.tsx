import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Monitor } from 'lucide-react'
import { TutorialTracker } from '@/components/analytics/PageTracker'
import { Breadcrumb } from '@/components/layout/Breadcrumb'
import { SectionConnecteurs } from '@/components/tutorials/claude-desktop/SectionConnecteurs'
import { SectionContexte } from '@/components/tutorials/claude-desktop/SectionContexte'
import { SectionDiscussions } from '@/components/tutorials/claude-desktop/SectionDiscussions'
import { SectionEnvironnements } from '@/components/tutorials/claude-desktop/SectionEnvironnements'
import { SectionInstaller } from '@/components/tutorials/claude-desktop/SectionInstaller'
import { SectionOngletCode } from '@/components/tutorials/claude-desktop/SectionOngletCode'
import { SectionProjets } from '@/components/tutorials/claude-desktop/SectionProjets'
import { SectionSkills } from '@/components/tutorials/claude-desktop/SectionSkills'
import { SectionVocal } from '@/components/tutorials/claude-desktop/SectionVocal'
import { Sommaire } from '@/components/tutorials/claude-desktop/Sommaire'
import { GUIDE_DESKTOP_URL } from '@/data/claude-desktop-guide'

export const metadata: Metadata = {
  title: 'Claude Desktop, le guide complet | Tutoriels',
  description:
    'Paramétrer Claude Desktop pour enseigner, pas à pas : onglet Code, environnements reliés à vos dossiers de cours, une discussion par tâche, sous-chats, compactage, skills, voix et connecteurs.',
}

const SUITES = [
  { href: '/claude-code/tutorials/creer-un-skill', titre: 'Créer son propre skill', texte: 'À partir d\'un cours que vous avez déjà fait.' },
  { href: '/claude-code/tutorials/parcours/prompt-craft', titre: 'Mieux formuler ses demandes', texte: 'Structurer, donner des sources, se faire interroger.' },
  { href: '/claude-code/tutorials/parcours/avance/av-subagents', titre: 'Orchestrer des sous-agents', texte: 'Produire une séquence complète en parallèle.' },
]

export default function GuideClaudeDesktopPage() {
  return (
    <div className="mx-auto max-w-6xl">
      {/* .math-bg est en overflow: hidden, ce qui neutralise position: sticky ; clip masque autant sans ce défaut. */}
      <style>{'.math-bg { overflow: clip; }'}</style>
      <TutorialTracker slug="guide-claude-desktop" title="Claude Desktop, le guide complet" />
      <Breadcrumb
        items={[
          { label: 'Claude Code', href: '/claude-code' },
          { label: 'Tutoriels', href: '/claude-code/tutorials' },
          { label: 'Claude Desktop', href: GUIDE_DESKTOP_URL },
        ]}
      />

      <header className="mx-auto mb-10 max-w-3xl space-y-4 text-center">
        <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700">
          <Monitor className="h-8 w-8 text-white" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold text-white">Claude Desktop, le guide complet</h1>
        <p className="text-lg text-gray-300">
          Un seul fil à suivre, l'application ouverte à côté. Chaque section explique une idée, puis vous la fait régler
          tout de suite. À la fin, Claude travaille dans vos dossiers de cours, avec vos méthodes, sans gaspiller votre
          forfait.
        </p>
        <p className="text-gray-300">
          Vous n'avez pas à tout faire d'un coup : les sections 1 à 4 suffisent pour commencer. Vos sections faites sont
          retenues dans ce navigateur.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[17rem_minmax(0,1fr)]">
        <Sommaire />
        <div className="min-w-0 space-y-8">
          <SectionInstaller />
          <SectionOngletCode />
          <SectionEnvironnements />
          <SectionDiscussions />
          <SectionContexte />
          <SectionSkills />
          <SectionVocal />
          <SectionConnecteurs />
          <SectionProjets />

          <section className="glass-card rounded-xl border-2 border-emerald-500/50 p-5 md:p-8 space-y-5">
            <h2 className="text-2xl md:text-3xl font-bold text-white">Et maintenant ?</h2>
            <p className="text-gray-300">
              Prenez un vrai travail de la semaine, ouvrez une discussion dans l'environnement « Cours » et lancez-vous.
              Pour la suite :
            </p>
            <div className="grid gap-3 md:grid-cols-3">
              {SUITES.map(({ href, titre, texte }) => (
                <Link
                  key={href}
                  href={href}
                  className="rounded-lg border border-white/15 bg-white/5 p-4 transition-colors hover:border-emerald-500/60"
                >
                  <span className="flex items-center gap-2 font-semibold text-emerald-200">
                    {titre} <ArrowRight className="h-4 w-4 shrink-0" />
                  </span>
                  <span className="mt-1 block text-sm text-gray-300">{texte}</span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
