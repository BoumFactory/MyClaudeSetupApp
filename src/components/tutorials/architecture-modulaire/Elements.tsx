/** Petits éléments de mise en page partagés par les sections du tutoriel. */

export function TitreEtape({ numero, titre }: { numero: number; titre: string }) {
  return (
    <div className="flex items-center gap-4">
      <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center text-white font-bold text-xl">
        {numero}
      </div>
      <h2 className="text-3xl font-bold">{titre}</h2>
    </div>
  )
}

export function Code({ children }: { children: React.ReactNode }) {
  return <code className="px-1 bg-slate-900 rounded">{children}</code>
}
