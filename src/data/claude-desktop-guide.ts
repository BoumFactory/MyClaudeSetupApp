/** Sections du guide Claude Desktop : l'id sert d'ancre, de clé de progression et d'entrée de recherche. */
export interface SectionGuide {
  id: string
  titre: string
  description: string
  duree: string
  tags: string[]
}

export const GUIDE_DESKTOP_URL = '/claude-code/tutorials/parcours/claude-desktop'

export const SECTIONS_GUIDE_DESKTOP: SectionGuide[] = [
  {
    id: 'cd-install',
    titre: 'Installer l\'application',
    description: 'Télécharger Claude Desktop, se connecter et vérifier les prérequis',
    duree: '5 min',
    tags: ['installation', 'claude desktop', 'abonnement'],
  },
  {
    id: 'cd-config',
    titre: 'Aller dans l\'onglet Code',
    description: 'Le seul onglet utile ici : dossier, modèle, et passage rapide au mode Auto',
    duree: '10 min',
    tags: ['onglet code', 'permissions', 'modèle', 'configuration'],
  },
  {
    id: 'cd-environnements',
    titre: 'Créer ses environnements',
    description: 'Un environnement par type de travail, avec les bons dossiers liés et les autres protégés',
    duree: '10 min',
    tags: ['environnement', 'dossier', 'cours', 'applications', 'exclure', 'hook', 'confidentialité'],
  },
  {
    id: 'cd-discussions',
    titre: 'Une tâche, une discussion',
    description: 'Une discussion par tâche, /clear pour repartir de zéro, puis archiver',
    duree: '5 min',
    tags: ['discussion', 'session', 'archiver', 'chat', 'clear'],
  },
  {
    id: 'cd-contexte',
    titre: 'Économiser le contexte',
    description: 'Lancer des sous-chats, comprendre le cache et le compactage à 400 000 tokens',
    duree: '15 min',
    tags: ['contexte', 'sous-agent', 'sous-chat', 'compactage', 'autocompact', 'cache', 'tokens'],
  },
  {
    id: 'cd-skills',
    titre: 'Utiliser et entretenir ses skills',
    description: 'Des résultats reproductibles, avec des skills courts qui s\'améliorent',
    duree: '15 min',
    tags: ['skill', 'skills', 'skill-creator', 'reproductible', 'amélioration'],
  },
  {
    id: 'cd-vocal',
    titre: 'Parler plutôt qu\'écrire',
    description: 'Dicter une demande longue ou discuter à voix haute',
    duree: '5 min',
    tags: ['vocal', 'dictée', 'micro', 'voix'],
  },
  {
    id: 'cd-connecteurs',
    titre: 'Ajouter un connecteur, si besoin',
    description: 'Canva par exemple, et la liste des connecteurs à explorer',
    duree: '5 min',
    tags: ['connecteur', 'canva', 'mcp'],
  },
  {
    id: 'cd-projets',
    titre: 'Et les projets ?',
    description: 'À quoi ils servent, et pourquoi les environnements suffisent souvent',
    duree: '5 min',
    tags: ['projet', 'projets'],
  },
]
