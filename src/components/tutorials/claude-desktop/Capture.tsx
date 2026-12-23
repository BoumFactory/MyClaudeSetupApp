import type { ReactNode } from 'react'
import Image from 'next/image'

interface CaptureProps {
  /** Chemin sous public/images/guides, sans extension : « claude/accueil ». */
  nom: string
  /** Ce que montre l'image, pour qui ne la voit pas. */
  alt: string
  /** Légende des repères numérotés, dans l'ordre. */
  reperes?: ReactNode[]
}

/** Capture d'une maquette de docs/maquettes (noms inventés). Un clic l'ouvre en grand. */
export function Capture({ nom, alt, reperes }: CaptureProps) {
  const src = `/images/guides/${nom}.webp`
  return (
    <figure className="space-y-3">
      <a href={src} target="_blank" rel="noopener noreferrer" title="Ouvrir l'image en grand" className="block">
        <Image
          src={src}
          alt={alt}
          width={2000}
          height={1240}
          sizes="(min-width: 1024px) 800px, 100vw"
          className="h-auto w-full rounded-xl border border-white/20 shadow-xl"
        />
      </a>
      <figcaption className="space-y-2">
        {reperes && (
          <ol className="grid gap-x-6 gap-y-2 text-gray-300 sm:grid-cols-2">
            {reperes.map((texte, i) => (
              <li key={i} className="flex gap-2">
                <span aria-hidden="true" className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange-700 text-sm font-bold text-white">
                  {i + 1}
                </span>
                <span>{texte}</span>
              </li>
            ))}
          </ol>
        )}
        <span className="block text-sm text-gray-400">Interface reproduite pour l'exemple : tous les noms sont inventés.</span>
      </figcaption>
    </figure>
  )
}
