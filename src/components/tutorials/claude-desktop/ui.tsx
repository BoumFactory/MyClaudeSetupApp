import type { ReactNode } from 'react'
import Link from 'next/link'
import { AlertTriangle, BookOpen, ExternalLink, Hand, Info } from 'lucide-react'
import { cn } from '@/lib/utils'

/** Blocs de mise en page communs aux sections du guide Claude Desktop. */

const DOC = 'https://code.claude.com/docs/fr/'

export function Sous({ children }: { children: ReactNode }) {
  return <h3 className="text-xl font-semibold text-white pt-4">{children}</h3>
}

export function P({ children }: { children: ReactNode }) {
  return <p className="text-gray-300 leading-relaxed">{children}</p>
}

export function B({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-white">{children}</strong>
}

export function C({ children }: { children: ReactNode }) {
  return <code className="rounded bg-slate-950/70 px-1.5 py-0.5 text-[0.9em] text-emerald-200 break-words">{children}</code>
}

export function Liste({ items, ordonnee = false }: { items: ReactNode[]; ordonnee?: boolean }) {
  const Tag = ordonnee ? 'ol' : 'ul'
  return (
    <Tag className={cn('ml-5 space-y-2 text-gray-300 leading-relaxed', ordonnee ? 'list-decimal' : 'list-disc')}>
      {items.map((item, i) => <li key={i} className="pl-1">{item}</li>)}
    </Tag>
  )
}

export function Lien({ href, children }: { href: string; children: ReactNode }) {
  const classe = 'text-emerald-300 underline underline-offset-4 hover:text-emerald-200'
  return href.startsWith('http') ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={classe}>{children}</a>
  ) : (
    <Link href={href} className={classe}>{children}</Link>
  )
}

/** Manipulation à faire tout de suite dans l'application. */
export function AFaire({ titre, children }: { titre: string; children: ReactNode }) {
  return (
    <div className="rounded-xl border-2 border-emerald-500/50 bg-emerald-950/30 p-5 space-y-4">
      <p className="flex items-center gap-2 font-semibold text-emerald-200">
        <Hand className="w-5 h-5 shrink-0" />
        <span>À faire maintenant : {titre}</span>
      </p>
      {children}
    </div>
  )
}

export function Encadre({ titre, attention = false, children }: { titre: string; attention?: boolean; children: ReactNode }) {
  const Icone = attention ? AlertTriangle : Info
  return (
    <div className={cn('rounded-lg border p-4 space-y-2', attention ? 'border-amber-500/40 bg-amber-950/30' : 'border-sky-500/40 bg-sky-950/30')}>
      <p className={cn('flex items-center gap-2 font-semibold', attention ? 'text-amber-200' : 'text-sky-200')}>
        <Icone className="w-4 h-4 shrink-0" /> {titre}
      </p>
      {children}
    </div>
  )
}

/** Renvois vers la documentation officielle. `page` : page de la doc Claude Code, ou URL complète. */
export function Doc({ liens }: { liens: { page: string; titre: string }[] }) {
  return (
    <div className="border-t border-white/10 pt-4 text-sm">
      <p className="flex items-center gap-2 font-semibold text-gray-200 mb-2">
        <BookOpen className="w-4 h-4 text-emerald-300" /> La documentation officielle
      </p>
      <ul className="flex flex-wrap gap-x-5 gap-y-2">
        {liens.map(({ page, titre }) => (
          <li key={page}>
            <a
              href={page.startsWith('http') ? page : DOC + page}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-emerald-300 underline underline-offset-4 hover:text-emerald-200"
            >
              {titre} <ExternalLink className="w-3 h-3" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
