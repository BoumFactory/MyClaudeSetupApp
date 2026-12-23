'use client'

import { Check, CheckCircle } from 'lucide-react'
import { useTutorialProgress } from '@/contexts/TutorialProgressContext'

export function BoutonFait({ id }: { id: string }) {
  const { isCompleted, markComplete } = useTutorialProgress()

  if (isCompleted(id)) {
    return (
      <p className="inline-flex items-center gap-2 text-sm font-semibold text-green-300" role="status">
        <CheckCircle className="w-5 h-5" /> Section faite
      </p>
    )
  }
  return (
    <button
      type="button"
      onClick={() => markComplete(id)}
      className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-600"
    >
      <Check className="w-4 h-4" /> Marquer comme fait
    </button>
  )
}
