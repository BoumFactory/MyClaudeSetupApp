/** Petits éléments de mise en page partagés par les sections du tutoriel. */

export function TitreEtape({ numero, titre }: { numero: number; titre: string }) {
  return (
    <div className="flex items-center gap-4">
      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center text-white font-bold text-xl">
        {numero}
      </div>
      <h2 className="text-3xl font-bold">{titre}</h2>
    </div>
  )
}

const COULEURS = {
  demande: "text-sky-300",
  agent: "text-violet-300",
  verification: "text-emerald-300",
  neutre: "text-gray-200",
}

export function Bloc({
  titre,
  type = "neutre",
  children,
}: {
  titre: string
  type?: keyof typeof COULEURS
  children: React.ReactNode
}) {
  return (
    <div className="space-y-2">
      <p className={`font-semibold ${COULEURS[type]}`}>{titre}</p>
      {children}
    </div>
  )
}

export function Code({ children }: { children: React.ReactNode }) {
  return <code className="px-1 bg-slate-900 rounded">{children}</code>
}

export function Liste({ children }: { children: React.ReactNode }) {
  return <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">{children}</ul>
}
