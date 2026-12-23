/**
 * Outils web autonomes (un fichier HTML à ouvrir dans le navigateur),
 * distribués par le panier. Chaque outil a sa page :
 *   /claude-code/applications/logiciels/<slug>
 */
import type { CartItem } from '@/types/cart-theme'

export interface OutilHtml {
  slug: string
  nom: string
  /** Pastille affichée à côté du titre */
  badge: string
  description: string
  tags: string[]
  /** Absent : le fichier, trop lourd pour le panier, se télécharge seul */
  item?: CartItem
  /** Le fichier HTML, servi par le site : s'ouvre dans le navigateur ou se télécharge */
  fichier: string
  /** Lien facultatif vers une fiche technique */
  ficheTechnique?: string
  couleur: 'violet' | 'emerald' | 'amber' | 'sky'
  /** Vrai : pas d'ouverture en ligne, seulement le téléchargement */
  telechargementSeul?: boolean
  /** Poids affiché sur le bouton */
  poids?: string
  image?: { src: string; alt: string; largeur: number; hauteur: number }
  fonctions?: { titre: string; texte: string }[]
  aSavoir?: string[]
  liens?: { href: string; texte: string }[]
}

export const OUTILS_HTML: OutilHtml[] = [
  {
    slug: 'ecriture-typst',
    nom: 'Écriture Typst',
    badge: 'Typst',
    description:
      'Un éditeur complet pour écrire cours, fiches et évaluations en Typst, avec la suite farfadet déjà dedans. Le PDF se met à jour pendant la frappe, en version professeur ou élève.',
    tags: ['Typst', 'IA', 'PDF prof et élève', 'Hors ligne'],
    // Hors de public/download : 30 Mo de plus alourdiraient la fonction qui prépare les ZIP
    fichier: '/logiciels/ecriture-typst.html',
    telechargementSeul: true,
    poids: '31 Mo',
    couleur: 'sky',
    image: {
      src: '/images/applications/ecriture-typst.webp',
      alt: "Écriture Typst : la liste des documents à gauche, le texte d'un cours sur le théorème de Pythagore au centre, la page mise en forme à droite",
      largeur: 1440,
      hauteur: 860,
    },
    fonctions: [
      { titre: 'IA intégrée', texte: "Des prompts prêts à compléter, à copier dans votre assistant, ou une demande directe à l'IA avec votre propre clé. Vous voyez la proposition avant de l'accepter." },
      { titre: 'Personnalisation', texte: 'En-tête, titres, encadrés, exercices et corrections : couleurs, icônes et styles se règlent avec un aperçu.' },
      { titre: 'Modèles', texte: "Cours, fiche d'exercices, évaluation, activité ou fiche de révision, en un ou plusieurs fichiers." },
      { titre: 'Import', texte: 'Vos fichiers .typ, un projet entier, des images, ou un export Typst de MathALEA.' },
      { titre: 'Export', texte: 'Les fichiers .typ, les PDF professeur et élève, et des cartes Anki.' },
      { titre: 'Formation', texte: 'Des leçons courtes pour apprendre Typst, corrigées pendant la frappe.' },
    ],
    aSavoir: [
      'Ouvrez le fichier téléchargé d’un double-clic, dans Chrome ou Edge. Il n’y a rien à installer.',
      'Vos documents restent sur votre poste. Seule une demande directe à l’IA envoie du texte, au service que vous avez choisi : n’y mettez aucune donnée d’élève.',
      'Le navigateur garde seulement une copie de secours : pensez à télécharger votre travail avant de fermer.',
    ],
    liens: [
      { href: '/claude-code/tutorials/typst', texte: 'Apprendre Typst' },
      { href: '/claude-code/download-typst-packages', texte: 'La suite farfadet' },
    ],
  },
  {
    slug: 'loiseau-generator',
    nom: 'Loiseau Generator',
    badge: 'Word',
    description:
      'Générateur de documents Word avec mise en page professionnelle style « Loiseau ». Créez des cours, exercices et évaluations avec un rendu imprimable soigné, directement depuis votre navigateur.',
    tags: ['Word .docx', 'Mise en page pro', 'Hors ligne'],
    item: { id: 'loiseau-generator', name: 'Loiseau Generator', type: 'logiciel', path: 'logiciels-enseignant/debutant/loiseau-generator', description: 'Generateur Word mise en page pro' },
    fichier: '/download/logiciels-enseignant/debutant/loiseau-generator/loiseau-generator.html',
    ficheTechnique: '/download/logiciels-enseignant/debutant/loiseau-generator/fiche_technique_ia_word.pdf',
    couleur: 'violet',
  },
  {
    slug: 'h5p-moodle',
    nom: 'Générateur H5P / Moodle',
    badge: 'H5P',
    description:
      'Créez des contenus interactifs H5P (QCM, glisser-déposer, textes à trous…) exportables directement dans Moodle ou tout LMS compatible. Interface visuelle, aucune connaissance technique requise.',
    tags: ['H5P interactif', 'Export Moodle', 'Hors ligne'],
    item: { id: 'h5p-generator', name: 'Générateur H5P/Moodle', type: 'logiciel', path: 'logiciels-enseignant/debutant/h5p-moodle', description: 'Contenus interactifs H5P exportables Moodle' },
    fichier: '/download/logiciels-enseignant/debutant/h5p-moodle/h5p-generator.html',
    couleur: 'emerald',
  },
  {
    slug: 'stats-datagouv',
    nom: 'Stats DataGouv',
    badge: 'Stats',
    description:
      'Générateur d’exercices de statistiques à partir de données réelles issues de data.gouv.fr. Donnez du sens aux maths avec des données authentiques (démographie, environnement, économie…).',
    tags: ['Données réelles', 'data.gouv.fr', 'Hors ligne'],
    item: { id: 'stats-datagouv', name: 'Stats DataGouv', type: 'logiciel', path: 'logiciels-enseignant/debutant/stats-datagouv', description: 'Exercices stats avec donnees reelles data.gouv.fr' },
    fichier: '/download/logiciels-enseignant/debutant/stats-datagouv/generateur-stats-datagouv.html',
    couleur: 'amber',
  },
]
