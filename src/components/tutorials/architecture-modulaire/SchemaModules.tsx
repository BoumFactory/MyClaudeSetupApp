"use client"

import { useState } from "react"
import { compterLignes, LIGNES_DIST, type NomFichier } from "./exemple-fichiers"

const MODULES: { nom: NomFichier; couleur: string }[] = [
  { nom: "src/index.html", couleur: "bg-orange-400" },
  { nom: "src/style.css", couleur: "bg-pink-400" },
  { nom: "src/js/calculs.js", couleur: "bg-sky-400" },
  { nom: "src/js/questions.js", couleur: "bg-violet-400" },
  { nom: "src/js/reponses.js", couleur: "bg-emerald-400" },
  { nom: "src/js/ecran.js", couleur: "bg-amber-400" },
]

const DEMANDES: { texte: string; cible: NomFichier }[] = [
  { texte: "Changer un message de correction", cible: "src/js/reponses.js" },
  { texte: "Rendre les questions plus difficiles", cible: "src/js/questions.js" },
  { texte: "Passer à 20 questions par série", cible: "src/js/ecran.js" },
  { texte: "Changer les couleurs", cible: "src/style.css" },
]

export function SchemaModules() {
  const [choix, setChoix] = useState(0)
  const { cible } = DEMANDES[choix]

  return (
    <div className="glass-card rounded-xl p-6 space-y-6">
      <div className="space-y-3">
        <p className="font-semibold text-teal-300">Choisissez une demande et regardez où l&apos;agent doit aller</p>
        <div className="flex flex-wrap gap-2">
          {DEMANDES.map((d, i) => (
            <button
              key={d.texte}
              type="button"
              aria-pressed={i === choix}
              onClick={() => setChoix(i)}
              className={`px-3 py-2 rounded-lg text-sm border transition-colors ${
                i === choix
                  ? "bg-teal-500/20 border-teal-400 text-teal-200"
                  : "border-white/10 text-muted-foreground hover:border-teal-400/40"
              }`}
            >
              {d.texte}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-3">
          <p className="font-semibold text-red-300">Un seul fichier</p>
          <div className="rounded-lg border-2 border-red-400/60 bg-slate-950/50 p-3" aria-hidden="true">
            {MODULES.map((m) => (
              <div
                key={m.nom}
                className="flex flex-col justify-around opacity-60"
                style={{ height: compterLignes(m.nom) * 1.6 }}
              >
                {Array.from({ length: Math.round(compterLignes(m.nom) / 5) }, (_, i) => (
                  <div key={i} className="h-1 rounded bg-slate-500" style={{ width: `${45 + ((i * 37) % 50)}%` }} />
                ))}
              </div>
            ))}
          </div>
          <p className="text-sm text-muted-foreground" role="status">
            Il cherche le bon passage parmi <strong className="text-foreground">{LIGNES_DIST} lignes</strong> où tout
            se suit.
          </p>
        </div>

        <div className="space-y-3">
          <p className="font-semibold text-teal-300">Des modules</p>
          <ul className="space-y-2">
            {MODULES.map((m) => {
              const actif = m.nom === cible
              return (
                <li
                  key={m.nom}
                  className={`flex items-center gap-3 rounded-lg border px-3 bg-slate-950/50 transition-all ${
                    actif ? "border-teal-400 ring-2 ring-teal-400/40" : "border-white/10 opacity-50"
                  }`}
                  style={{ minHeight: 28 + compterLignes(m.nom) * 0.6 }}
                >
                  <span className={`w-2 h-4 rounded ${m.couleur}`} aria-hidden="true" />
                  <span className="text-sm font-mono text-gray-200">{m.nom}</span>
                  <span className="ml-auto text-xs text-muted-foreground">{compterLignes(m.nom)} lignes</span>
                </li>
              )
            })}
          </ul>
          <p className="text-sm text-muted-foreground" role="status">
            Il ouvre <strong className="text-foreground">{cible}</strong> :{" "}
            <strong className="text-foreground">{compterLignes(cible)} lignes</strong>.
          </p>
        </div>
      </div>

      <p className="text-xs text-muted-foreground">
        Longueurs réelles des fichiers de l&apos;exemple ci-dessous. Selon la demande, l&apos;agent peut aussi
        consulter un second module.
      </p>
    </div>
  )
}
