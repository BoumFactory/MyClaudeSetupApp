import Link from "next/link"
import { AppWindow, Boxes, BookOpen, ExternalLink } from "lucide-react"
import { CodeBlock } from "@/components/ui/code-block"
import { TitreEtape } from "./Elements"
import { LIENS, RECAPITULATIF } from "./textes"

export function SectionRecapitulatif() {
  return (
    <section className="space-y-6">
      <TitreEtape numero={7} titre="Récapitulatif : les prompts dans l'ordre" />
      <div className="space-y-4">
        {RECAPITULATIF.map((r, i) => (
          <div key={r.etape} className="glass-card rounded-xl p-5 space-y-2">
            <p className="font-semibold text-sky-300">
              {i + 1}. {r.etape}
            </p>
            <CodeBlock language="text" code={r.prompt} />
          </div>
        ))}
      </div>
      <p className="text-sm text-muted-foreground">
        Pour une deuxième application, sautez l&apos;installation et repartez du prompt 2, dans un nouveau dossier.
        Changez le nom et la description.
      </p>
    </section>
  )
}

export function SectionLiens() {
  return (
    <section className="glass-card rounded-xl p-8 space-y-4 border-l-4 border-sky-400">
      <div className="flex items-center gap-3">
        <BookOpen className="w-6 h-6 text-sky-400" />
        <h2 className="text-2xl font-bold">Pour aller plus loin</h2>
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        {LIENS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card rounded-lg p-4 border border-white/10 hover:border-sky-400/40 transition-colors flex items-start gap-2"
          >
            <ExternalLink className="w-4 h-4 text-sky-400 flex-shrink-0 mt-0.5" />
            <span className="text-sm text-gray-200">{l.texte} (en anglais)</span>
          </a>
        ))}
      </div>
      <div className="flex flex-wrap gap-3 pt-2 text-sm">
        <Link
          href="/claude-code/tutorials/architecture-modulaire"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-teal-500/15 text-teal-400 hover:bg-teal-500/25 transition-colors"
        >
          <Boxes className="w-4 h-4" /> Architecture modulaire
        </Link>
        <Link
          href="/claude-code/tutorials/premiere-app-tauri"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-500/15 text-amber-400 hover:bg-amber-500/25 transition-colors"
        >
          <AppWindow className="w-4 h-4" /> Application React + Tauri
        </Link>
      </div>
    </section>
  )
}
