import { Fragment, type ReactNode } from 'react'
import { ArrowRight, RotateCcw } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Bloc, Legende, Ligne } from './SchemasContexte'

/** Schémas communs aux guides Claude Desktop et Codex. Proportions illustratives, aucune mesure. */

function Cadre({ alt, legende, children }: { alt: string; legende: ReactNode; children: ReactNode }) {
  return (
    <figure className="rounded-xl border border-white/15 bg-slate-950/50 p-5 space-y-4">
      <div role="img" aria-label={alt}>{children}</div>
      <figcaption className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-gray-300">{legende}</figcaption>
    </figure>
  )
}

const TEINTES = ['bg-emerald-800', 'bg-sky-800', 'bg-violet-800', 'bg-amber-800']
const MORCEAUX = ['Résou', 'dre', ' l', '\'é', 'quation', ' 3', 'x', ' +', ' 5', ' =', ' 1', '1', '.']

export function SchemaTokens() {
  return (
    <Cadre
      alt="La phrase « Résoudre l'équation 3x + 5 = 11. » est découpée en une douzaine de petits morceaux, les tokens. Une page en contient des centaines, un dossier de cours des centaines de milliers."
      legende="Découpage donné pour l'idée : chaque modèle coupe à sa façon."
    >
      <p className="flex flex-wrap gap-1 text-lg text-white">
        {MORCEAUX.map((m, i) => (
          <span key={i} className={cn('whitespace-pre rounded px-1.5 py-0.5', TEINTES[i % TEINTES.length])}>{m}</span>
        ))}
      </p>
      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        <Bloc className="border-white/20 bg-white/10">Une phrase : une douzaine</Bloc>
        <Bloc className="border-white/20 bg-white/10">Une page : des centaines</Bloc>
        <Bloc className="border-white/20 bg-white/10">Un dossier de cours : des centaines de milliers</Bloc>
      </div>
    </Cadre>
  )
}

export function SchemaCompactage({ seuil }: { seuil: string }) {
  const etapes = [
    ['Au début', 0, 15],
    ['Après une heure', 0, 50],
    [`Tout près du seuil`, 0, 78],
    ['Juste après', 12, 0],
    ['La suite', 12, 22],
  ] as const
  return (
    <Cadre
      alt="La discussion grossit jusqu'au seuil. Elle est alors remplacée par un court résumé, puis recommence à grossir."
      legende={<>
        <Legende couleur="bg-amber-400">messages et fichiers lus</Legende>
        <Legende couleur="bg-emerald-600">résumé</Legende>
        <Legende couleur="bg-red-400">{seuil}</Legende>
      </>}
    >
      <div className="space-y-2">
        {etapes.map(([nom, resume, reste]) => (
          <Ligne key={nom} nom={nom}>
            <span className="bg-emerald-600" style={{ width: `${resume}%` }} />
            <span className="bg-amber-400" style={{ width: `${reste}%` }} />
            <span style={{ width: `${80 - resume - reste}%` }} />
            <span className="w-1 bg-red-400" />
          </Ligne>
        ))}
      </div>
    </Cadre>
  )
}

export function SchemaDiscussions() {
  const taches = [['Évaluation', 'bg-emerald-600'], ['Diaporama', 'bg-sky-600'], ['Courrier', 'bg-violet-600']] as const
  return (
    <Cadre
      alt="Dans une seule discussion, le courrier fait relire l'évaluation et le diaporama. Avec trois discussions, chaque tâche ne relit que ses propres messages."
      legende="Chaque ligne montre ce que l'IA relit pour faire la tâche."
    >
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <p className="font-semibold text-white">Une seule discussion</p>
          {taches.map(([nom], i) => (
            <Ligne key={nom} nom={nom}>
              {taches.slice(0, i + 1).map(([n, c]) => <span key={n} className={c} style={{ width: '30%' }} />)}
            </Ligne>
          ))}
        </div>
        <div className="space-y-2">
          <p className="font-semibold text-white">Une discussion par tâche</p>
          {taches.map(([nom, c]) => (
            <Ligne key={nom} nom={nom}><span className={c} style={{ width: '30%' }} /></Ligne>
          ))}
        </div>
      </div>
    </Cadre>
  )
}

/** Suite d'étapes reliées par des flèches ; `boucle` : ce qui ramène au début. */
export function SchemaEtapes({ etapes, boucle, alt, legende }: { etapes: [string, string][]; boucle?: string; alt: string; legende: string }) {
  return (
    <Cadre alt={alt} legende={legende}>
      <div className="flex flex-col gap-2 md:flex-row md:items-stretch">
        {etapes.map(([titre, texte], i) => (
          <Fragment key={titre}>
            {i > 0 && <ArrowRight className="h-5 w-5 shrink-0 rotate-90 self-center text-emerald-300 md:rotate-0" />}
            <Bloc className="flex-1 border-emerald-400/50 bg-emerald-950/50">
              <span className="block font-semibold text-white">{titre}</span>
              <span className="text-gray-300">{texte}</span>
            </Bloc>
          </Fragment>
        ))}
      </div>
      {boucle && (
        <p className="mt-3 flex items-center justify-center gap-2 rounded-lg border border-dashed border-emerald-400/50 py-2 text-sm text-emerald-200">
          <RotateCcw className="h-4 w-4 shrink-0" /> {boucle}
        </p>
      )}
    </Cadre>
  )
}

/** Où va chaque consigne : fichier permanent, skill ou message. */
export function SchemaConsignes({ fichier }: { fichier: string }) {
  const niveaux = [
    [fichier, 'Lu à chaque discussion', '« Les évaluations ont toujours un corrigé. »', 'md:mr-0'],
    ['Le skill', 'Lu quand la tâche s\'y prête', '« Quatre exercices, barème sur 20. »', 'md:mr-16'],
    ['Votre message', 'Lu dans cette discussion seulement', '« Thalès, 4e, une heure. »', 'md:mr-32'],
  ]
  return (
    <Cadre
      alt={`Trois niveaux de consignes : ${fichier}, lu à chaque discussion ; le skill, lu quand la tâche s'y prête ; votre message, propre à la discussion.`}
      legende="Plus la barre est longue, plus la consigne sert souvent."
    >
      <div className="space-y-2">
        {niveaux.map(([nom, quand, exemple, marge]) => (
          <div key={nom} className={cn('rounded-lg border border-emerald-400/50 bg-emerald-950/50 px-4 py-2', marge)}>
            <p className="text-white"><span className="font-semibold">{nom}</span> <span className="text-sm text-emerald-200">· {quand}</span></p>
            <p className="text-sm text-gray-300">{exemple}</p>
          </div>
        ))}
      </div>
    </Cadre>
  )
}
