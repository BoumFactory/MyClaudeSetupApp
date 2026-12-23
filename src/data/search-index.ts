import { PARCOURS, CAPSULES } from '@/data/parcours'
import { GUIDE_DESKTOP_URL, SECTIONS_GUIDE_DESKTOP } from '@/data/claude-desktop-guide'
import { VOCABULARY } from '@/data/vocabulary'
import { AI_PACKAGES } from '@/data/ai-packages'
import categoriesData from '@/../public/render/Reveals/categories.json'

export type SearchCategory =
  | 'tutoriel'
  | 'presentation'
  | 'package'
  | 'application'
  | 'formation'
  | 'video'
  | 'vocabulaire'

export interface SearchableItem {
  id: string
  title: string
  description: string
  category: SearchCategory
  categoryLabel: string
  tags: string[]
  url: string
  /** Extended content for deep search (stripped HTML) */
  content?: string
  /** Icon emoji or name */
  icon?: string
  /** Additional metadata for display */
  meta?: Record<string, string>
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
}

export function buildSearchIndex(): SearchableItem[] {
  const items: SearchableItem[] = []

  // ============ 1. Tutorials from parcours ============
  for (const parcours of PARCOURS) {
    items.push({
      id: `parcours-${parcours.id}`,
      title: parcours.title,
      description: parcours.description,
      category: 'tutoriel',
      categoryLabel: 'Parcours tutoriel',
      tags: ['parcours', 'tutoriel'],
      url: `/claude-code/tutorials/parcours/${parcours.id}`,
      icon: parcours.icon,
      meta: {
        type: 'Parcours',
        capsules: `${parcours.capsules.length} capsules`,
      },
    })
  }

  // Sections du guide Claude Desktop (une seule page, une ancre par section)
  for (const section of SECTIONS_GUIDE_DESKTOP) {
    items.push({
      id: `guide-${section.id}`,
      title: `Claude Desktop : ${section.titre}`,
      description: section.description,
      category: 'tutoriel',
      categoryLabel: 'Guide Claude Desktop',
      tags: section.tags,
      url: `${GUIDE_DESKTOP_URL}#${section.id}`,
    })
  }

  // Capsules from CAPSULES object — each capsule has its own page
  for (const capsule of Object.values(CAPSULES)) {
    const contentParts: string[] = []
    if (capsule.sections?.info) contentParts.push(capsule.sections.info)
    if (capsule.sections?.exemple) contentParts.push(capsule.sections.exemple)
    if (capsule.sections?.pratique) contentParts.push(capsule.sections.pratique)

    // Find parent parcours title for display
    const parentParcours = PARCOURS.find(p => p.id === capsule.parcours)

    items.push({
      id: `capsule-${capsule.id}`,
      title: capsule.title,
      description: capsule.description,
      category: 'tutoriel',
      categoryLabel: `Capsule — ${parentParcours?.title || capsule.parcours}`,
      tags: [
        ...(capsule.tags || []),
        'capsule',
        capsule.parcours,
      ],
      url: `/claude-code/tutorials/parcours/${capsule.parcours}/${capsule.id}`,
      content: stripHtml(contentParts.join(' ')),
      meta: {
        parcours: parentParcours?.title || capsule.parcours,
        duration: capsule.duration || '',
      },
    })
  }

  // ============ 2. Installation guides (static) ============
  const installationGuides = [
    {
      id: 'python-install',
      title: 'Installation Python',
      description: 'Guide complet pour installer Python et configurer votre environnement',
      url: '/claude-code/tutorials/python-install',
      tags: ['python', 'installation', 'prérequis'],
    },
    {
      id: 'nodejs-install',
      title: 'Installation Node.js',
      description: 'Installer Node.js et npm pour Claude Code et les outils web',
      url: '/claude-code/tutorials/nodejs-install',
      tags: ['nodejs', 'installation', 'prérequis'],
    },
    {
      id: 'vscode-miktex',
      title: 'VS Code + MiKTeX',
      description: 'Configuration de VS Code et MiKTeX pour LaTeX',
      url: '/claude-code/tutorials/vscode-miktex',
      tags: ['vscode', 'miktex', 'latex', 'installation'],
    },
    {
      id: 'vscode-snippets',
      title: 'Snippets VS Code pour LaTeX',
      description: 'Raccourcis et autocomplétion pour vos macros et environnements LaTeX, écrits par Claude Code',
      url: '/claude-code/tutorials/vscode-snippets',
      tags: ['vscode', 'snippets', 'raccourcis', 'autocomplétion', 'latex', 'macros'],
    },
    {
      id: 'guide-codex',
      title: 'L\'application Codex, en images',
      description: 'Projet relié à ses cours, autorisations, un chat par tâche, compactage, skills et AGENTS.md',
      url: '/claude-code/tutorials/codex',
      tags: ['codex', 'chatgpt', 'openai', 'application', 'agents.md', 'skills', 'compactage', 'projet'],
    },
    {
      id: 'claude-desktop-install',
      title: 'Installation Claude Desktop',
      description: 'Installer et configurer l\'application Claude Desktop',
      url: '/claude-code/tutorials/claude-desktop-install',
      tags: ['claude desktop', 'installation', 'setup'],
    },
    {
      id: 'claude-code-install',
      title: 'Installation Claude Code',
      description: 'Installer Claude Code CLI et ses dépendances',
      url: '/claude-code/tutorials/claude-code-install',
      tags: ['claude code', 'cli', 'installation'],
    },
    {
      id: 'claude-code-config',
      title: 'Configuration Claude Code',
      description: 'Installer toute la configuration en une commande (Claude Code ou Codex)',
      url: '/claude-code/tutorials/claude-code-config',
      tags: ['configuration', 'claude code', 'codex', 'setup', 'installation', 'une commande'],
    },
    {
      id: 'bfcours-setup',
      title: 'Configuration bfcours',
      description: 'Installer et configurer le package LaTeX bfcours',
      url: '/claude-code/tutorials/bfcours-setup',
      tags: ['bfcours', 'latex', 'configuration'],
    },
    {
      id: 'utilisation-config',
      title: 'Utilisation et configuration avancée',
      description: 'Guide avancé pour optimiser votre configuration',
      url: '/claude-code/tutorials/utilisation-config',
      tags: ['configuration', 'utilisation', 'avancé'],
    },
    {
      id: 'git-install',
      title: 'Installation Git pour Windows',
      description: 'Installer Git et Git Bash, le terminal que Claude Code utilise sous Windows ; winget pour les autres outils',
      url: '/claude-code/tutorials/git-install',
      tags: ['git', 'git bash', 'winget', 'ffmpeg', 'installation', 'prérequis', 'windows'],
    },
    {
      id: 'premiere-app-tauri',
      title: 'Première application React + Tauri',
      description: 'Créer une application locale en demandant tout à Claude Code : Rust, Build Tools, workspace avec cache Rust partagé, installeur Windows',
      url: '/claude-code/tutorials/premiere-app-tauri',
      tags: ['tauri', 'react', 'rust', 'cargo', 'application', 'installeur', 'workspace', 'winget', 'prérequis'],
    },
    {
      id: 'premiere-app-go',
      title: 'Première application en Go',
      description: 'Créer une application de bureau légère en Go en demandant tout à l\'agent : installation, projet, tests, fichier exe à partager',
      url: '/claude-code/tutorials/premiere-app-go',
      tags: ['go', 'golang', 'application', 'bureau', 'exe', 'léger', 'winget'],
    },
    {
      id: 'architecture-modulaire',
      title: 'Demander une application modulaire',
      description: 'De petits fichiers dans src, un script de build, un seul fichier final dans dist : des modifications plus simples et moins de contexte',
      url: '/claude-code/tutorials/architecture-modulaire',
      tags: ['modulaire', 'architecture', 'build', 'dist', 'monolithique', 'contexte', 'application', 'html'],
    },
    {
      id: 'connecteurs',
      title: 'Connecteurs, serveurs MCP et clés API',
      description: 'Relier Claude à Google Drive, Gmail, Agenda, Canva… ; serveurs MCP ; clés API ; précautions sur les données d\'élèves',
      url: '/claude-code/tutorials/connecteurs',
      tags: ['connecteur', 'mcp', 'api', 'clé api', 'google drive', 'gmail', 'canva', 'rgpd', 'services externes'],
    },
    {
      id: 'mods',
      title: 'Les mods de Claude Code',
      description: 'Personnaliser l\'interface de Claude Code : panneau, bandeau, notification de bureau, commande. Mod notif-bureau à télécharger',
      url: '/claude-code/tutorials/mods',
      tags: ['mod', 'mods', 'plugin', 'notification', 'interface', 'personnalisation', 'plugin-authoring'],
    },
  ]

  for (const guide of installationGuides) {
    items.push({
      id: guide.id,
      title: guide.title,
      description: guide.description,
      category: 'tutoriel',
      categoryLabel: 'Guide d\'installation',
      tags: guide.tags,
      url: guide.url,
    })
  }

  // ============ 3. Presentations ============
  // Human-readable titles for presentation slugs
  const presentationTitles: Record<string, string> = {
    'architecture-claude-code-reveals': 'Le dossier .claude/ : le cerveau de mon assistant',
    'claude-code-interface': "Claude Code : l'application et le terminal",
    'commandes-disponibles': "Les commandes : des skills d'un seul fichier",
    'mods-et-garde-fous': 'Mes mods : garder la main sur l\'agent (corbeille, dossiers interdits, recherches filtrées)',
    'tex-document-creator-system': 'Tex Document Creator',
    'reveals-presentation-system': 'Skill reveals : de la demande au diaporama prêt à projeter',
    'programmes-officiels-system': 'Skills programmes et progression : du BO 2026 à la progression annuelle',
    'bfcours-latex-system': 'Skill latex : de la demande au PDF relu',
    'bfcours-typst-skill': 'Skill Typst : de la demande aux PDF professeur et élève',
    'jupyter-notebook-skill': 'Jupyter Notebook',
    'qcm-creator-skill': 'QCM Creator',
    'blueprint-eval-skill': 'Blueprint Eval',
    'bareme-actions-eleves-skill': 'Skill barème détaillé : du sujet corrigé au barème justifié',
    'capsule-video-skill': 'Skill capsules vidéo : de la demande à la vidéo animée',
    'creer-un-skill': 'Créer son propre skill : la démarche en six étapes',
  }

  // Présentations de skills retirés : fichiers conservés, mais ni menu ni recherche
  const removedPresentations = new Set([
    'skill-creator-system',
    'beamer-presentation-system',
    'educational-app-builder-system',
    'interactive-animation-skill',
    'infography-generator-skill',
    'agent-make-images',
  ])

  const categories = categoriesData as any

  if (categories.categories) {
    for (const category of categories.categories) {
      for (const subcategory of category.subcategories || []) {
        for (const presentation of subcategory.presentations || []) {
          if (removedPresentations.has(presentation.slug)) continue
          const title = presentationTitles[presentation.slug]
            || presentation.slug.replace(/-/g, ' ').replace(/\b\w/g, (c: string) => c.toUpperCase())

          items.push({
            id: `pres-${presentation.slug}`,
            title,
            description: presentation.comment || '',
            category: 'presentation',
            categoryLabel: `Présentation — ${subcategory.name}`,
            tags: [
              ...(presentation.tags || []),
              presentation.level || '',
              category.name,
              'diaporama', 'présentation',
            ].filter(Boolean),
            url: `/claude-code/presentations/${presentation.slug}`,
            meta: {
              level: presentation.level || '',
              category: category.name,
              subcategory: subcategory.name,
            },
          })
        }
      }
    }
  }

  // ============ 4. AI Packages ============
  for (const pkg of AI_PACKAGES) {
    const highlights = pkg.highlights || []
    const tags = [
      ...highlights.slice(0, 5).map((h: string) => h.toLowerCase()),
      'package',
      'téléchargement',
      'setup',
      'claude code',
    ]

    items.push({
      id: `pkg-${pkg.id}`,
      title: `Package ${pkg.name}`,
      description: pkg.description,
      category: 'package',
      categoryLabel: 'Package IA',
      tags: tags.filter(Boolean),
      url: `/claude-code/download-ai-packages#package-${pkg.id}`,
      icon: pkg.icon,
      content: [
        ...highlights,
        ...pkg.skills,
      ].join(' '),
      meta: {
        tier: `Niveau ${pkg.tier}`,
        skills: `${pkg.skills.length} skills`,
      },
    })
  }

  // ============ 4b. Packages Typst ============
  items.push({
    id: 'pkg-typst-farfadet',
    title: 'Packages Typst farfadet',
    description:
      'farfadet : 25 paquets Typst pour cours, exercices et évaluations de maths. Installation en une commande, documentation PDF, application Écriture Typst et vidéo de démonstration.',
    category: 'package',
    categoryLabel: 'Package Typst',
    tags: ['typst', 'farfadet', 'bfcours-typst', 'forge', 'écriture typst', 'application', 'installation', 'tinymist', 'package'],
    url: '/claude-code/download-typst-packages',
    icon: '📄',
  })

  items.push({
    id: 'formation-typst-interactive',
    title: 'Formation Typst interactive',
    description:
      '45 leçons pour apprendre Typst et farfadet : éditeur et aperçu en direct, compilation dans le navigateur, cahier des charges vérifié automatiquement.',
    category: 'tutoriel',
    categoryLabel: 'Formation interactive',
    tags: ['typst', 'farfadet', 'formation', 'tutoriel', 'exercices', 'tcbtab', 'tabvar', 'qcm', 'géométrie', 'rdopp', 'rdarithm'],
    url: '/claude-code/tutorials/typst',
    icon: '📄',
  })

  items.push({
    id: 'tuto-capsules-video',
    title: 'Créer des vidéos avec Claude Code',
    description:
      'Capsules animées : une correction d\'exercice ou un cours devient une vidéo où chaque geste suit la voix. Installeur, skill capsule-video, voix de synthèse ou clonée, tuto tout-en-un à lire ou à télécharger.',
    category: 'tutoriel',
    categoryLabel: 'Tutoriel vidéo',
    tags: ['vidéo', 'capsule', 'animation', 'voix', 'pocket tts', 'skill', 'capsule-video', 'tutoriel', 'correction', 'ffmpeg'],
    url: '/claude-code/tutorials/capsules-video',
    icon: '🎬',
  })

  items.push({
    id: 'tuto-creer-un-skill',
    title: 'Créer son propre skill avec skill-creator',
    description:
      'Tutoriel en six étapes : se faire interviewer par grill-me, laisser skill-creator écrire un skill qui rédige vos cours comme vous, le tester sur un cours connu, le rendre auto-améliorable. Prompts prêts à copier, pack grill-me à télécharger.',
    category: 'tutoriel',
    categoryLabel: 'Tutoriel à étapes',
    tags: ['skill', 'skill-creator', 'créer un skill', 'grill-me', 'interview', 'plugin', 'anthropic', 'tutoriel', 'auto-amélioration', 'cours modèle'],
    url: '/claude-code/tutorials/creer-un-skill',
    icon: '🪄',
  })

  // ============ 5. Applications ============
  const applications = [
    {
      id: 'app-second-degre',
      title: 'Second Degré - Partie 2',
      description: 'Application Flask interactive pour l\'apprentissage des équations du second degré (signe, tableau de variations, extremum)',
      url: '/claude-code/applications/educatives#second-degre',
      tags: ['app flask', 'maths', 'second degré', 'équations', 'python'],
      categoryLabel: 'Application éducative — Flask',
    },
    {
      id: 'app-produit-scalaire',
      title: 'Produit Scalaire',
      description: 'Animation interactive pour visualiser et comprendre le produit scalaire de deux vecteurs',
      url: '/claude-code/applications/educatives#produit-scalaire',
      tags: ['animation', 'géométrie', 'vecteurs', 'produit scalaire', 'html'],
      categoryLabel: 'Application éducative — Animation',
    },
    {
      id: 'app-trigonometrie',
      title: 'Trigonométrie',
      description: 'Animation du cercle trigonométrique avec visualisation des fonctions sin, cos et tan',
      url: '/claude-code/applications/educatives#trigo',
      tags: ['animation', 'cercle trigonométrique', 'trigonométrie', 'html'],
      categoryLabel: 'Application éducative — Animation',
    },
    {
      id: 'app-tables-multiplication',
      title: 'Tables de multiplication en capsules',
      description: "L'élève compose sa capsule audio, vidéo ou animée pour apprendre ou réviser ses tables. Un fichier HTML à télécharger ou à ouvrir en ligne.",
      url: '/claude-code/applications/educatives#tables-multiplication',
      tags: ['tables', 'multiplication', 'calcul mental', 'audio', 'mp3', 'vidéo', 'élèves', 'collège', 'html'],
      categoryLabel: 'Application éducative',
    },
    {
      id: 'app-recueil-prompts',
      title: 'Prompts IA pour les élèves',
      description: "Recueil de 16 prompts guidés, de la 6e à la Terminale : l'IA sert de tuteur sans donner la réponse. Un fichier HTML à télécharger.",
      url: '/claude-code/applications/educatives#recueil-prompts',
      tags: ['prompts', 'élèves', 'tuteur', 'ia', 'collège', 'lycée', 'html'],
      categoryLabel: 'Application éducative',
    },
    {
      id: 'app-revisions',
      title: 'Application de Révisions',
      description: 'Application Tauri de révision multi-matières avec QCM et questions libres. Support LaTeX pour les maths.',
      url: '/claude-code/applications/educatives#global-revision',
      tags: ['qcm', 'révisions', 'multi-matières', 'évaluation', 'tauri', 'latex'],
      categoryLabel: 'Application éducative — Tauri',
    },
    {
      id: 'app-python-lycee',
      title: 'Python pour le Lycée',
      description: 'Notebook Jupyter pour enseigner Python aux mathématiques avec numpy et matplotlib',
      url: '/claude-code/applications/educatives#python-lycee',
      tags: ['jupyter', 'notebook', 'python', 'numpy', 'matplotlib'],
      categoryLabel: 'Application éducative — Jupyter',
    },
    {
      id: 'app-bftools',
      title: 'BFtools',
      description: 'Suite d\'outils de productivité et d\'automatisation pour enseignants sur GitHub',
      url: '/claude-code/applications/logiciels',
      tags: ['outils', 'enseignant', 'productivité', 'github', 'automatisation'],
      categoryLabel: 'Logiciel enseignant',
    },
    {
      id: 'app-bureau-gestion-classes',
      title: 'Gestion de classes',
      description: 'Plans de classe et rôles des élèves : exécutable Windows à lancer sans installation, données gardées sur le poste',
      url: '/claude-code/applications/logiciels/gestion-classes',
      tags: ['plan de classe', 'rôles', 'classe', 'exécutable', 'windows'],
      categoryLabel: 'Logiciel enseignant',
    },
    {
      id: 'app-bureau-activite-timer',
      title: 'Activité-Timer',
      description: 'Minuteur d\'activité à projeter en classe : exécutable Windows à lancer sans installation',
      url: '/claude-code/applications/logiciels/activite-timer',
      tags: ['minuteur', 'timer', 'classe', 'exécutable', 'windows'],
      categoryLabel: 'Logiciel enseignant',
    },
    {
      id: 'app-bureau-exos-lombards',
      title: 'Exos Lombards',
      description: 'Fiches, devoirs et sujets bac composés à partir de vos exercices LaTeX : exécutable Windows sans installation, avec kit de départ',
      url: '/claude-code/applications/logiciels/exos-lombards',
      tags: ['exercices', 'latex', 'bfcours', 'fiches', 'devoirs', 'exécutable', 'windows'],
      categoryLabel: 'Logiciel enseignant',
    },
    {
      id: 'app-qf-studio',
      title: 'QF-Studio',
      description: 'Questions flash à créer et projeter en classe : application Windows avec mise à jour automatique',
      url: '/claude-code/applications/logiciels/qf-studio',
      tags: ['questions flash', 'automatismes', 'latex', 'windows', 'mise à jour'],
      categoryLabel: 'Logiciel enseignant',
    },
    {
      id: 'app-ecriture-typst',
      title: 'Écriture Typst',
      description: 'Éditeur Typst complet en un fichier HTML à télécharger : aperçu en direct, versions professeur et élève, IA, personnalisation, export PDF',
      url: '/claude-code/applications/logiciels/ecriture-typst',
      tags: ['typst', 'farfadet', 'éditeur', 'cours', 'fiches', 'évaluation', 'pdf', 'ia', 'hors ligne'],
      categoryLabel: 'Logiciel enseignant',
    },
    {
      id: 'tuto-installer-typst',
      title: 'Installer Typst et le régler dans QF-Studio',
      description: "L'exécutable typst.exe : poids, téléchargement, premières commandes et choix du moteur dans QF-Studio",
      url: '/claude-code/tutorials/typst#installer-typst',
      tags: ['typst', 'typst.exe', 'installation', 'winget', 'qf-studio', 'moteur'],
      categoryLabel: 'Tutoriel',
    },
    {
      id: 'ressource-tuiles-algebriques',
      title: 'Tuiles algébriques',
      description: 'Dix capsules vidéo et dix fiches élève et professeur : nombres relatifs, calcul littéral, équations, distributivité',
      url: '/claude-code/applications/logiciels/tuiles-algebriques',
      tags: ['tuiles', 'algèbre', 'relatifs', 'calcul littéral', 'vidéo', 'fiches', 'collège'],
      categoryLabel: 'Capsules et fiches',
    },
  ]

  for (const app of applications) {
    items.push({
      id: app.id,
      title: app.title,
      description: app.description,
      category: 'application',
      categoryLabel: app.categoryLabel,
      tags: app.tags,
      url: app.url,
    })
  }

  // ============ 7. Videos ============
  items.push({
    id: 'videos-claude-code',
    title: 'Vidéos Claude Code',
    description: 'Tutoriels vidéo et démonstrations de Claude Code sur YouTube',
    category: 'video',
    categoryLabel: 'Vidéo',
    tags: ['vidéo', 'youtube', 'démonstration', 'tutoriel'],
    url: '/claude-code/videos',
  })

  // ============ 8. Vocabulary ============
  for (const term of VOCABULARY) {
    const vocabId = term.term.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')

    items.push({
      id: `vocab-${vocabId}`,
      title: term.term,
      description: stripHtml(term.definition),
      category: 'vocabulaire',
      categoryLabel: 'Vocabulaire',
      tags: [
        term.term.toLowerCase(),
        ...(term.aliases || []).map(a => a.toLowerCase()),
        'vocabulaire',
        'définition',
      ].filter(Boolean),
      url: term.docUrl || '/claude-code/tutorials/parcours/quick-view/qv-overview',
      meta: term.docUrl ? { lien: 'Documentation officielle' } : { lien: 'Voir dans le tutoriel Quick View' },
    })
  }

  return items
}

// Cache the index
let cachedIndex: SearchableItem[] | null = null

export function getSearchIndex(): SearchableItem[] {
  if (!cachedIndex) {
    cachedIndex = buildSearchIndex()
  }
  return cachedIndex
}

export function invalidateSearchCache(): void {
  cachedIndex = null
}
