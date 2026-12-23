import { ArrowRight, FileCode, FolderTree, Hammer } from "lucide-react"
import { Code, TitreEtape } from "./Elements"
import { SchemaModules } from "./SchemaModules"

const ETAPES = [
  {
    icone: FolderTree,
    nom: "src/",
    titre: "La source",
    texte: "Plusieurs petits fichiers, un rôle chacun. C'est ici que l'agent travaille.",
  },
  {
    icone: Hammer,
    nom: "build.mjs",
    titre: "Le script de build",
    texte: "Une trentaine de lignes qui recollent les morceaux dans le bon ordre.",
  },
  {
    icone: FileCode,
    nom: "dist/index.html",
    titre: "Le livrable",
    texte: "Un seul fichier, fabriqué automatiquement. C'est lui que vous partagez.",
  },
]

export function SectionProbleme() {
  return (
    <section className="space-y-6">
      <TitreEtape numero={1} titre="Le problème du fichier de 3 000 lignes" />

      <div className="glass-card rounded-xl p-6 space-y-3 text-muted-foreground">
        <p>
          Sans consigne, un agent écrit souvent une petite application web dans un seul fichier HTML. Au début, tout va
          bien. Puis vous ajoutez des niveaux, un score, des réglages… et le fichier atteint 3 000 lignes.
        </p>
        <ul className="list-disc list-inside space-y-2 text-sm">
          <li>
            <strong className="text-foreground">Il lit davantage.</strong> L&apos;agent sait lire un fichier par
            morceaux. Mais il doit d&apos;abord trouver les bons, puis en relire d&apos;autres pour comprendre ce qui
            dépend de quoi.
          </li>
          <li>
            <strong className="text-foreground">Votre forfait et sa mémoire de travail y passent.</strong> Lire 3 000
            lignes en entier coûte de l&apos;ordre de 20 000 jetons (<em>tokens</em>). C&apos;est une estimation, à
            partir de la densité de l&apos;exemple de cette page.
          </li>
          <li>
            <strong className="text-foreground">Il risque de casser autre chose.</strong> Quand tout est mélangé, une
            retouche du score peut dérégler l&apos;affichage.
          </li>
          <li>
            <strong className="text-foreground">Vous ne vous y retrouvez plus.</strong> Même sans savoir programmer, on
            comprend ce que contient <Code>questions.js</Code>. Pas ce qui se cache à la ligne 1 847.
          </li>
        </ul>
      </div>

      <SchemaModules />
    </section>
  )
}

export function SectionPrincipe() {
  return (
    <section className="space-y-6">
      <TitreEtape numero={2} titre="Le principe : une source, un livrable" />

      <div className="flex flex-col md:flex-row md:items-stretch gap-3">
        {ETAPES.map(({ icone: Icone, nom, titre, texte }, i) => (
          <div key={nom} className="contents">
            {i > 0 && (
              <ArrowRight
                className="w-6 h-6 text-teal-400 self-center flex-shrink-0 rotate-90 md:rotate-0"
                aria-hidden="true"
              />
            )}
            <div className="glass-card rounded-xl p-5 space-y-2 border border-teal-500/20 md:flex-1">
              <Icone className="w-6 h-6 text-teal-400" />
              <h3 className="text-lg font-semibold text-teal-300">{titre}</h3>
              <p className="font-mono text-sm text-gray-200">{nom}</p>
              <p className="text-sm text-muted-foreground">{texte}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="glass-card rounded-xl p-6 space-y-3 border-2 border-teal-500/40">
        <p className="text-lg font-semibold text-teal-200">On modifie src/, jamais dist/.</p>
        <p className="text-sm text-muted-foreground">
          <Code>dist/</Code> est refait à chaque construction : une correction écrite dedans disparaît à la suivante.
        </p>
        <p className="text-sm text-muted-foreground">
          Le fichier unique garde tout son intérêt : il s&apos;envoie par courriel, se dépose sur un ENT et
          s&apos;ouvre hors ligne. Il est seulement le <strong className="text-foreground">résultat</strong>, pas
          l&apos;endroit où l&apos;on travaille.
        </p>
      </div>
    </section>
  )
}
