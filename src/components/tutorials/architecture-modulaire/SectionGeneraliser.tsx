import Link from "next/link"
import { BookOpen, ExternalLink } from "lucide-react"
import { Code, TitreEtape } from "./Elements"

const LIEN = "text-teal-400 hover:underline"

const TECHNOLOGIES = [
  {
    nom: "Page web (HTML)",
    source: "src/ : page, style, scripts",
    assemblage: "node build.mjs",
    livrable: "dist/index.html",
  },
  {
    nom: "Go",
    source: "Plusieurs fichiers .go, plus l'interface dans son dossier",
    assemblage: "go build",
    livrable: "Un seul exécutable, interface comprise si elle est intégrée avec embed",
    lien: { href: "/claude-code/tutorials/premiere-app-go", texte: "Tutoriel Go" },
  },
  {
    nom: "Tauri + React",
    source: "src/ : un composant par fichier ; src-tauri/ : le moteur Rust",
    assemblage: "pnpm tauri build",
    livrable: "Un installeur",
    lien: { href: "/claude-code/tutorials/premiere-app-tauri", texte: "Tutoriel Tauri" },
  },
  {
    nom: "Python",
    source: "Un fichier .py par rôle, plus un main.py",
    assemblage: "pyinstaller --onefile main.py",
    livrable: "Un exécutable dans dist/",
  },
]

const REPERES = [
  "Vous pouvez dire le rôle du fichier en une phrase, sans « et aussi ».",
  "Le nom du fichier suffit à deviner ce qu'il contient.",
  "Une demande courante ne touche qu'un ou deux fichiers.",
]

const EXCES = [
  "Des dizaines de fichiers de quelques lignes : l'agent passe son temps à les ouvrir.",
  "Un fichier fourre-tout nommé utils ou divers.",
  "Un fichier coupé en deux seulement parce qu'il est long, alors qu'il n'a qu'un rôle.",
]

const LIENS = [
  { href: "https://code.claude.com/docs/fr/memory", texte: "Claude Code : le fichier CLAUDE.md" },
  { href: "https://code.claude.com/docs/fr/costs", texte: "Claude Code : réduire la consommation de jetons" },
  { href: "https://pkg.go.dev/embed", texte: "Go : intégrer des fichiers avec embed (en anglais)" },
  { href: "https://pyinstaller.org/en/stable/", texte: "PyInstaller : la documentation (en anglais)" },
]

export function SectionDecoupage() {
  return (
    <section className="space-y-6">
      <TitreEtape numero={5} titre="Jusqu'où découper ?" />
      <p className="text-muted-foreground">
        On découpe par rôle, pas par nombre de lignes. Une toute petite application peut se contenter de trois
        fichiers : la page, le style, le script.
      </p>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="glass-card rounded-xl p-5 space-y-3 border border-emerald-500/20">
          <h3 className="text-lg font-semibold text-emerald-300">Le découpage est bon si…</h3>
          <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
            {REPERES.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
        <div className="glass-card rounded-xl p-5 space-y-3 border border-red-500/20">
          <h3 className="text-lg font-semibold text-red-300">L&apos;excès inverse</h3>
          <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
            {EXCES.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export function SectionAilleurs() {
  return (
    <section className="space-y-6">
      <TitreEtape numero={6} titre="Le même principe ailleurs" />
      <p className="text-muted-foreground">
        Avec d&apos;autres langages, l&apos;outil d&apos;assemblage existe déjà. La règle ne change pas : plusieurs
        fichiers à la source, un seul à partager.
      </p>
      <div className="overflow-x-auto rounded-lg border border-white/10">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/10 text-left text-teal-300">
              <th className="p-3">Technologie</th>
              <th className="p-3">La source</th>
              <th className="p-3">L&apos;assemblage</th>
              <th className="p-3">Le livrable</th>
            </tr>
          </thead>
          <tbody className="text-muted-foreground">
            {TECHNOLOGIES.map((t) => (
              <tr key={t.nom} className="border-b border-white/5 last:border-0 align-top">
                <td className="p-3 font-semibold text-gray-300">
                  {t.nom}
                  {t.lien && (
                    <Link href={t.lien.href} className={`block font-normal ${LIEN}`}>
                      {t.lien.texte}
                    </Link>
                  )}
                </td>
                <td className="p-3">{t.source}</td>
                <td className="p-3">
                  <Code>{t.assemblage}</Code>
                </td>
                <td className="p-3">{t.livrable}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export function PourAllerPlusLoin() {
  return (
    <section className="glass-card rounded-xl p-8 space-y-4 border-l-4 border-teal-400">
      <div className="flex items-center gap-3">
        <BookOpen className="w-6 h-6 text-teal-400" />
        <h2 className="text-2xl font-bold">Pour aller plus loin</h2>
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        {LIENS.map((l) => (
          <a
            key={l.href}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-card rounded-lg p-4 flex items-start gap-2"
          >
            <ExternalLink className="w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5" />
            <span className="text-sm text-gray-200">{l.texte}</span>
          </a>
        ))}
      </div>
    </section>
  )
}
