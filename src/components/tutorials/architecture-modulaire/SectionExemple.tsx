import Link from "next/link"
import { CodeBlock } from "@/components/ui/code-block"
import { Code, TitreEtape } from "./Elements"
import { compterLignes, FICHIERS, LIGNES_DIST, type NomFichier } from "./exemple-fichiers"
import { ARBORESCENCE, COMMANDES } from "./textes"

const SOURCES: { nom: NomFichier; langage: string; role: string }[] = [
  { nom: "src/js/calculs.js", langage: "javascript", role: "les mathématiques" },
  { nom: "src/js/questions.js", langage: "javascript", role: "le choix des questions" },
  { nom: "src/js/reponses.js", langage: "javascript", role: "la correction" },
  { nom: "src/js/ecran.js", langage: "javascript", role: "l'affichage et les boutons" },
  { nom: "src/index.html", langage: "html", role: "la structure de la page" },
  { nom: "src/style.css", langage: "css", role: "l'apparence" },
  { nom: "tests.mjs", langage: "javascript", role: "la vérification automatique" },
]

const EXPLICATIONS = [
  {
    titre: "La liste SCRIPTS",
    texte:
      "Elle fixe l'ordre d'assemblage. Le fichier qui démarre l'application vient en dernier, quand tout le reste est prêt.",
  },
  {
    titre: "Les repères",
    texte:
      "src/index.html contient deux commentaires, « ICI LE CSS » et « ICI LE JS ». Le script les remplace par le contenu des fichiers. S'il en manque un, il s'arrête et le dit.",
  },
  {
    titre: "Deux pièges évités",
    texte:
      "Certains caractères du code, comme « $& » ou une balise </script>, casseraient un collage naïf. Les deux lignes commentées s'en occupent.",
  },
  {
    titre: "L'avertissement",
    texte:
      "Le script écrit « Ne pas modifier » en haut du fichier fabriqué. Un agent qui l'ouvre par erreur sait où aller.",
  },
]

export function SectionExemple() {
  return (
    <section className="space-y-6">
      <TitreEtape numero={3} titre="Un exemple complet : l'entraîneur de fractions" />

      <div className="glass-card rounded-xl p-6 space-y-4">
        <p className="text-muted-foreground">
          Une fraction s&apos;affiche, l&apos;élève tape la fraction irréductible égale. S&apos;il répond 4/6 pour
          12/18, l&apos;application lui dit de simplifier encore. Au bout de dix questions, il voit son score.
        </p>
        <CodeBlock language="text" code={ARBORESCENCE} />
      </div>

      <div className="glass-card rounded-xl p-6 space-y-4">
        <h3 className="text-xl font-bold">Le script de build</h3>
        <p className="text-sm text-muted-foreground">
          Vous n&apos;avez pas à l&apos;écrire : l&apos;agent s&apos;en charge. Il suffit de savoir ce qu&apos;il fait :
          lire les fichiers, les coller dans la page, enregistrer le résultat.
        </p>
        <CodeBlock language="javascript" filename="build.mjs" code={FICHIERS["build.mjs"]} />
        <dl className="grid md:grid-cols-2 gap-4 text-sm">
          {EXPLICATIONS.map((e) => (
            <div key={e.titre}>
              <dt className="font-semibold text-teal-300">{e.titre}</dt>
              <dd className="text-muted-foreground">{e.texte}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="glass-card rounded-xl p-6 space-y-4">
        <h3 className="text-xl font-bold">Construire et vérifier</h3>
        <p className="text-sm text-muted-foreground">
          L&apos;agent lance ces deux commandes lui-même. Il faut seulement Node.js, en version 20.11 ou plus récente (
          <Link href="/claude-code/tutorials/nodejs-install" className="text-teal-400 hover:underline">
            tutoriel Node.js
          </Link>
          ).
        </p>
        <CodeBlock language="powershell" code={COMMANDES} />
        <p className="text-sm text-muted-foreground">
          La première fabrique <Code>dist/index.html</Code> ({LIGNES_DIST} lignes, 5 Ko). La seconde contrôle les
          calculs sans ouvrir la page. C&apos;est possible parce que les mathématiques sont séparées de
          l&apos;affichage.
        </p>
        <p className="text-sm text-muted-foreground">
          Pour voir le résultat, double-cliquez sur <Code>dist/index.html</Code>.
        </p>
      </div>

      <div className="space-y-3">
        <h3 className="text-xl font-bold">Les autres fichiers, si vous êtes curieux</h3>
        {SOURCES.map((s) => (
          <details key={s.nom} className="glass-card rounded-xl p-4">
            <summary className="cursor-pointer text-sm">
              <span className="font-mono text-teal-300">{s.nom}</span>
              <span className="text-muted-foreground">
                {" "}
                : {s.role} ({compterLignes(s.nom)} lignes)
              </span>
            </summary>
            <div className="mt-4">
              <CodeBlock language={s.langage} filename={s.nom} code={FICHIERS[s.nom]} />
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}
