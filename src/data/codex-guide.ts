/** Guide de l'application Codex : l'id sert d'ancre, l'ordre fixe la numérotation. */
export const GUIDE_CODEX_URL = '/claude-code/tutorials/codex'

export const SECTIONS_GUIDE_CODEX = [
  { id: 'cx-installer', titre: 'Installer et ouvrir Codex' },
  { id: 'cx-ecran', titre: 'Lire l\'écran' },
  { id: 'cx-projet', titre: 'Relier le dossier de ses cours' },
  { id: 'cx-chats', titre: 'Une tâche, un chat' },
  { id: 'cx-contexte', titre: 'Économiser le contexte' },
  { id: 'cx-skills', titre: 'Donner ses consignes et ses skills' },
  { id: 'cx-dicter', titre: 'Dicter ses demandes' },
  { id: 'cx-donnees', titre: 'Plugins et données personnelles' },
] as const

export type IdSectionCodex = (typeof SECTIONS_GUIDE_CODEX)[number]['id']
