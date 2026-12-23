import Link from "next/link"
import { CheckCircle, Feather, MessageSquareText } from "lucide-react"
import type { Metadata } from "next"
import { Breadcrumb } from "@/components/layout/Breadcrumb"
import { TutorialTracker } from "@/components/analytics/PageTracker"
import { SectionPourquoi } from "@/components/tutorials/premiere-app-go/SectionPourquoi"
import { SectionInstallation, SectionProjet } from "@/components/tutorials/premiere-app-go/SectionsPreparation"
import { SectionCreation } from "@/components/tutorials/premiere-app-go/SectionCreation"
import { SectionVerification } from "@/components/tutorials/premiere-app-go/SectionVerification"
import { SectionPartage } from "@/components/tutorials/premiere-app-go/SectionPartage"
import { SectionLiens, SectionRecapitulatif } from "@/components/tutorials/premiere-app-go/SectionFin"

export const metadata: Metadata = {
  title: "Première application en Go | Tutoriels",
  description:
    "Créer une application de bureau légère en Go en demandant tout à Claude Code : installation, règles du projet, création, vérifications et fichier exe unique à partager.",
}

const PRINCIPE = [
  { titre: "Ce que vous demandez", texte: "un prompt à copier dans l'onglet Code de Claude Desktop." },
  { titre: "Ce que l'agent fait", texte: "pour savoir à quoi vous attendre." },
  { titre: "Comment vérifier", texte: "le signe que tout s'est bien passé." },
]

export default function PremiereAppGoPage() {
  return (
    <div className="space-y-12">
      <TutorialTracker slug="premiere-app-go" title="Première application en Go" />

      <Breadcrumb
        items={[
          { label: "Claude Code", href: "/claude-code" },
          { label: "Tutoriels", href: "/claude-code/tutorials" },
          { label: "Première application en Go", href: "/claude-code/tutorials/premiere-app-go" },
        ]}
      />

      <section className="text-center space-y-4">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 mb-4">
          <Feather className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold glow-text">Ma première application en Go</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Une application de bureau légère, dans un seul fichier à copier. Vous décrivez ce que vous voulez,
          l&apos;agent écrit le code.
        </p>
      </section>

      <section className="glass-card rounded-xl p-6 border-2 border-sky-500/30 space-y-3">
        <div className="flex items-center gap-3">
          <MessageSquareText className="w-6 h-6 text-sky-400" />
          <h2 className="text-xl font-bold">Le principe de ce tutoriel</h2>
        </div>
        <p className="text-muted-foreground">Chaque étape pratique suit le même ordre :</p>
        <ul className="space-y-2 text-muted-foreground">
          {PRINCIPE.map((p) => (
            <li key={p.titre} className="flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-sky-400 flex-shrink-0 mt-1" />
              <span>
                <strong className="text-foreground">{p.titre}</strong> : {p.texte}
              </span>
            </li>
          ))}
        </ul>
        <p className="text-sm text-muted-foreground">
          Il vous faut Claude Desktop déjà installé (
          <Link href="/claude-code/tutorials/claude-desktop-install" className="text-sky-400 hover:underline">
            voir le tutoriel
          </Link>
          ). Les exemples sont pour Windows.
        </p>
      </section>

      <SectionPourquoi />
      <SectionInstallation />
      <SectionProjet />
      <SectionCreation />
      <SectionVerification />
      <SectionPartage />
      <SectionRecapitulatif />
      <SectionLiens />
    </div>
  )
}
