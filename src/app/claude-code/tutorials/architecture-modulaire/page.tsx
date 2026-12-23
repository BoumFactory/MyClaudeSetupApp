import { Blocks } from "lucide-react"
import { Breadcrumb } from "@/components/layout/Breadcrumb"
import { TutorialTracker } from "@/components/analytics/PageTracker"
import { SectionProbleme, SectionPrincipe } from "@/components/tutorials/architecture-modulaire/SectionPourquoi"
import { SectionExemple } from "@/components/tutorials/architecture-modulaire/SectionExemple"
import { SectionPrompts } from "@/components/tutorials/architecture-modulaire/SectionPrompts"
import {
  PourAllerPlusLoin,
  SectionAilleurs,
  SectionDecoupage,
} from "@/components/tutorials/architecture-modulaire/SectionGeneraliser"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Demander une application modulaire | Tutoriels",
  description:
    "Demander à Claude Code une application découpée en petits fichiers, avec un script de build qui assemble un seul fichier à partager : exemple complet, prompts à copier et règles pour le CLAUDE.md.",
}

export default function ArchitectureModulairePage() {
  return (
    <div className="space-y-12">
      <TutorialTracker slug="architecture-modulaire" title="Demander une application modulaire" />

      <Breadcrumb
        items={[
          { label: "Claude Code", href: "/claude-code" },
          { label: "Tutoriels", href: "/claude-code/tutorials" },
          { label: "Application modulaire", href: "/claude-code/tutorials/architecture-modulaire" },
        ]}
      />

      <section className="text-center space-y-4">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-500 to-cyan-600 mb-4">
          <Blocks className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold glow-text">Demander une application modulaire</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Travaillez sur plusieurs petits fichiers, partagez-en un seul. L&apos;agent modifie plus facilement votre
          application, et vous vous y retrouvez.
        </p>
      </section>

      <SectionProbleme />
      <SectionPrincipe />
      <SectionExemple />
      <SectionPrompts />
      <SectionDecoupage />
      <SectionAilleurs />
      <PourAllerPlusLoin />
    </div>
  )
}
