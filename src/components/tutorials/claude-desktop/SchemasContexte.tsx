import { cn } from '@/lib/utils'

/** Schémas de la section « contexte ». Proportions illustratives, aucune mesure. */

const MESSAGES = [
  { nom: 'Message 1', cache: 0, nouveau: 22 },
  { nom: 'Message 2', cache: 22, nouveau: 14 },
  { nom: 'Message 3', cache: 36, nouveau: 16 },
  { nom: 'Message 4', cache: 52, nouveau: 12 },
]

export function SchemaCache() {
  return (
    <figure className="rounded-xl border border-white/15 bg-slate-950/50 p-5 space-y-3">
      <div
        role="img"
        aria-label="À chaque message, toute la discussion est renvoyée. La partie déjà connue est relue depuis le cache, seule la fin est nouvelle. Après un changement de modèle, tout est relu au prix fort."
        className="space-y-2"
      >
        {MESSAGES.map(({ nom, cache, nouveau }) => (
          <Ligne key={nom} nom={nom}>
            <span className="bg-emerald-600" style={{ width: `${cache}%` }} />
            <span className="bg-amber-400" style={{ width: `${nouveau}%` }} />
          </Ligne>
        ))}
        <Ligne nom="Message 5, autre modèle">
          <span className="bg-amber-400" style={{ width: '78%' }} />
        </Ligne>
      </div>
      <figcaption className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-gray-300">
        <Legende couleur="bg-emerald-600">déjà en cache, relu à tarif réduit</Legende>
        <Legende couleur="bg-amber-400">lu pour la première fois, ou à nouveau, au prix fort</Legende>
      </figcaption>
    </figure>
  )
}

export function SchemaSousChat() {
  return (
    <figure className="rounded-xl border border-white/15 bg-slate-950/50 p-5 space-y-4">
      <div
        role="img"
        aria-label="Sans sous-chat, les vingt fiches lues restent dans la discussion principale. Avec un sous-chat, elles restent dans le contexte du sous-chat et seul un résumé revient."
        className="grid gap-4 md:grid-cols-2"
      >
        <div className="space-y-2">
          <p className="font-semibold text-white">Tout dans la discussion</p>
          <Bloc className="border-white/20 bg-white/10">Votre demande</Bloc>
          <Bloc className="border-amber-400/50 bg-amber-950/50 py-10">Le contenu des 20 fiches, relu à chaque message suivant</Bloc>
          <Bloc className="border-white/20 bg-white/10">La réponse</Bloc>
        </div>
        <div className="space-y-2">
          <p className="font-semibold text-white">Avec un sous-chat</p>
          <Bloc className="border-white/20 bg-white/10">Votre demande</Bloc>
          <div className="ml-6 border-l-2 border-dashed border-emerald-400/60 pl-4">
            <Bloc className="border-emerald-400/50 bg-emerald-950/50 py-6">Le sous-chat lit les 20 fiches, de son côté</Bloc>
          </div>
          <Bloc className="border-emerald-400/50 bg-emerald-950/50">Son résumé, en dix lignes</Bloc>
          <Bloc className="border-white/20 bg-white/10">La réponse</Bloc>
        </div>
      </div>
      <figcaption className="text-sm text-gray-300">
        Avec un sous-chat, la discussion principale ne garde que le résumé.
      </figcaption>
    </figure>
  )
}

export function Ligne({ nom, children }: { nom: string; children: React.ReactNode }) {
  return (
    <div className="sm:flex sm:items-center sm:gap-3">
      <span className="block text-sm text-gray-300 sm:w-48 sm:shrink-0">{nom}</span>
      <span className="flex h-5 w-full overflow-hidden rounded bg-white/5">{children}</span>
    </div>
  )
}

export function Legende({ couleur, children }: { couleur: string; children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className={cn('h-3 w-3 shrink-0 rounded-sm', couleur)} /> {children}
    </span>
  )
}

export function Bloc({ className, children }: { className: string; children: React.ReactNode }) {
  return <div className={cn('rounded-lg border px-3 py-2 text-center text-sm text-gray-100', className)}>{children}</div>
}
