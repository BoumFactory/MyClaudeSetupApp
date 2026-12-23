"use client"

import { useState, useRef } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Code2,
  BookOpen,
  Download,
  Presentation,
  GraduationCap,
  ChevronDown,
  Menu,
  X,
  Sparkles,
  Package,
  Image,
  Terminal,
  Monitor,
  BarChart3,
  Video,
  Shuffle,
  FileVideo2,
  FileText,
  FileCode2,
  History,
  Settings,
  AlignJustify,
  Wrench,
  MessageSquareText,
  Search,
  Wand2
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useBackgroundAnimation } from "@/contexts/BackgroundAnimationContext"

/**
 * Navigation principale de l'application avec sous-menus
 */
export function MainNav() {
  const pathname = usePathname()
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  const [openCategory, setOpenCategory] = useState<string | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [openMobileSubmenu, setOpenMobileSubmenu] = useState<string | null>(null)
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null)
  const { currentAnimation, cycleAnimation, animations } = useBackgroundAnimation()

  const currentAnimationInfo = animations.find(a => a.id === currentAnimation)

  const navItems = [
    {
      title: "Tutoriels",
      href: "/claude-code/tutorials",
      icon: GraduationCap,
      featured: true, // Item mis en avant
      accent: true, // Mise en valeur renforcée (badge + dégradé)
      badge: "À la une",
      isMultiLevel: true,
      submenu: [
        {
          title: "Parcours pas à pas",
          isCategory: true,
          icon: GraduationCap,
          description: "Formations interactives avec suivi de progression",
          presentations: [
            {
              title: "Hub tutoriels",
              href: "/claude-code/tutorials",
              icon: BookOpen,
              description: "Page d'aiguillage des parcours"
            },
            {
              title: "Claude Desktop",
              href: "/claude-code/tutorials/parcours/claude-desktop",
              icon: Monitor,
              description: "Parcours principal, conseillé"
            },
            {
              title: "Codex",
              href: "/claude-code/tutorials/codex",
              icon: Terminal,
              description: "L'application d'OpenAI, en images"
            },
            {
              title: "Quick View",
              href: "/claude-code/tutorials/parcours/quick-view",
              icon: Shuffle,
              description: "Aperçu rapide des fonctionnalités"
            },
            {
              title: "Agents CLI",
              href: "/claude-code/tutorials/parcours/claude-code",
              icon: Terminal,
              description: "Claude Code, Codex et Gemini CLI"
            },
            {
              title: "Communiquer avec l'IA",
              href: "/claude-code/tutorials/parcours/prompt-craft",
              icon: MessageSquareText,
              description: "Structurer ses prompts et invoquer les bons outils"
            },
            {
              title: "Formation Typst",
              href: "/claude-code/tutorials/typst",
              icon: FileCode2,
              description: "45 leçons interactives avec farfadet, compilées dans le navigateur"
            },
            {
              title: "Avancé",
              href: "/claude-code/tutorials/parcours/avance",
              icon: Sparkles,
              description: "Architecture agents, skills et hooks"
            },
            {
              title: "Créer son propre skill",
              href: "/claude-code/tutorials/creer-un-skill",
              icon: Wand2,
              description: "Six étapes : interview, écriture, test, amélioration continue"
            },
          ]
        },
        {
          title: "Créer des vidéos",
          isCategory: true,
          icon: Video,
          description: "Capsules animées avec Claude Code",
          presentations: [
            {
              title: "Capsules vidéo animées",
              href: "/claude-code/tutorials/capsules-video",
              icon: FileVideo2,
              description: "Corrections et cours en vidéo, voix de synthèse ou clonée"
            },
          ]
        },
        {
          title: "Logiciels",
          isCategory: true,
          icon: Download,
          description: "Installation des outils nécessaires",
          presentations: [
            {
              title: "Python",
              href: "/claude-code/tutorials/python-install",
              icon: Download,
              description: "Installation de Python"
            },
            {
              title: "Node.js",
              href: "/claude-code/tutorials/nodejs-install",
              icon: Download,
              description: "Installation de Node.js"
            },
            {
              title: "VS Code + MiKTeX",
              href: "/claude-code/tutorials/vscode-miktex",
              icon: Download,
              description: "Éditeur et compilateur LaTeX"
            },
            {
              title: "Snippets VS Code",
              href: "/claude-code/tutorials/vscode-snippets",
              icon: Download,
              description: "Raccourcis pour vos macros LaTeX"
            },
            {
              title: "Git pour Windows",
              href: "/claude-code/tutorials/git-install",
              icon: Download,
              description: "Git Bash pour Claude Code"
            },
            {
              title: "Application modulaire",
              href: "/claude-code/tutorials/architecture-modulaire",
              icon: Download,
              description: "Petits fichiers, script de build, un fichier final"
            },
            {
              title: "Première app en Go",
              href: "/claude-code/tutorials/premiere-app-go",
              icon: Download,
              description: "Application de bureau légère"
            },
            {
              title: "Première app Tauri",
              href: "/claude-code/tutorials/premiere-app-tauri",
              icon: Download,
              description: "Application locale React + Tauri"
            },
            {
              title: "Claude Desktop",
              href: "/claude-code/tutorials/claude-desktop-install",
              icon: Monitor,
              description: "Installation de l'application"
            },
            {
              title: "Claude Code",
              href: "/claude-code/tutorials/claude-code-install",
              icon: Terminal,
              description: "Installation du CLI"
            },
            {
              title: "Config Claude Code",
              href: "/claude-code/tutorials/claude-code-config",
              icon: Settings,
              description: "Configuration initiale"
            },
          ]
        },
        {
          title: "API et services externes",
          isCategory: true,
          icon: Wrench,
          description: "Configuration d'API et services tiers",
          presentations: [
            {
              title: "Utilisation et config",
              href: "/claude-code/tutorials/utilisation-config",
              icon: Settings,
              description: "Utilisation et configuration avancée"
            },
            {
              title: "BFCours Setup",
              href: "/claude-code/tutorials/bfcours-setup",
              icon: Wrench,
              description: "Configuration du package BFCours"
            },
            {
              title: "Connecteurs et API",
              href: "/claude-code/tutorials/connecteurs",
              icon: Settings,
              description: "Connecteurs claude.ai, MCP, clés API"
            },
            {
              title: "Les mods",
              href: "/claude-code/tutorials/mods",
              icon: Wand2,
              description: "Personnaliser l'interface de Claude Code"
            },
          ]
        },
      ]
    },
    {
      title: "Vidéos",
      href: "/claude-code/videos",
      icon: Video,
      featured: true, // Item mis en avant
      submenu: [
        {
          title: "Vidéos Claude Code",
          href: "/claude-code/videos",
          icon: FileVideo2,
          description: "Démonstration de mon utilisation de Claude Code"
        },
      ]
    },
    {
      title: "Présentations",
      href: "/claude-code/presentations",
      icon: Presentation,
      isMultiLevel: true,
      submenu: [
        {
          title: "Architecture de ma config Claude Code",
          isCategory: true,
          icon: Code2,
          description: "Architecture et interface",
          presentations: [
            {
              title: "Le dossier .claude/",
              href: "/claude-code/presentations/architecture-claude-code-reveals",
              icon: Presentation,
              description: "Le cerveau de l'assistant, brique par brique"
            },
            {
              title: "Application et terminal",
              href: "/claude-code/presentations/claude-code-interface",
              icon: Presentation,
              description: "Claude Code sous ses deux visages"
            },
            {
              title: "Les commandes",
              href: "/claude-code/presentations/commandes-disponibles",
              icon: Presentation,
              description: "Des skills d'un seul fichier"
            },
            {
              title: "Mes mods et garde-fous",
              href: "/claude-code/presentations/mods-et-garde-fous",
              icon: Presentation,
              description: "Corbeille, dossiers interdits, recherches filtrées"
            },
          ]
        },
        {
          title: "Agents et Skills",
          isCategory: true,
          icon: Sparkles,
          description: "Systèmes de création automatisés",
          presentations: [
            {
              title: "Tex Document Creator",
              href: "/claude-code/presentations/tex-document-creator-system",
              icon: Presentation,
              description: "Création de documents LaTeX"
            },
            {
              title: "Skill reveals",
              href: "/claude-code/presentations/reveals-presentation-system",
              icon: Presentation,
              description: "De la demande au diaporama prêt à projeter"
            },
            {
              title: "Skills programmes et progression",
              href: "/claude-code/presentations/programmes-officiels-system",
              icon: Presentation,
              description: "Du BO 2026 à la progression annuelle"
            },
            {
              title: "Skill capsules vidéo",
              href: "/claude-code/presentations/capsule-video-skill",
              icon: Presentation,
              description: "De la demande à la vidéo animée"
            },
          ]
        },
        {
          title: "Skills expérimentaux",
          isCategory: true,
          icon: Package,
          description: "Skills disponibles dans Claude-Code-Setup",
          presentations: [
            {
              title: "Jupyter Notebook",
              href: "/claude-code/presentations/jupyter-notebook-skill",
              icon: Presentation,
              description: "Notebooks pédagogiques Python"
            },
            {
              title: "QCM Creator",
              href: "/claude-code/presentations/qcm-creator-skill",
              icon: Presentation,
              description: "QCM mathématiques rdmcq"
            },
            {
              title: "Blueprint Eval",
              href: "/claude-code/presentations/blueprint-eval-skill",
              icon: Presentation,
              description: "Fiches de révision interactives"
            },
            {
              title: "Skill barème détaillé",
              href: "/claude-code/presentations/bareme-actions-eleves-skill",
              icon: Presentation,
              description: "Du sujet corrigé au barème justifié"
            },
          ]
        },
        {
          title: "Outils d'écriture",
          isCategory: true,
          icon: BookOpen,
          description: "Création et compilation en LaTeX et en Typst",
          presentations: [
            {
              title: "Skill latex",
              href: "/claude-code/presentations/bfcours-latex-system",
              icon: Presentation,
              description: "De la demande au PDF relu"
            },
            {
              title: "Skill Typst",
              href: "/claude-code/presentations/bfcours-typst-skill",
              icon: Presentation,
              description: "PDF professeur et élève avec farfadet"
            },
          ]
        },
      ]
    },
    {
      title: "Applications",
      href: "/claude-code/applications",
      icon: Settings,
      isMultiLevel: true,
      // Une page par logiciel : garder en accord avec le sommaire
      // src/app/claude-code/applications/logiciels/page.tsx
      submenu: [
        {
          title: "Vue d'ensemble",
          isCategory: true,
          icon: Package,
          description: "Toutes les applications, pour les élèves et pour l'enseignant",
          presentations: [
            {
              title: "Applications Éducatives",
              href: "/claude-code/applications/educatives",
              icon: GraduationCap,
              description: "Pour les élèves : exercices, visualisations, Python"
            },
            {
              title: "Logiciels Enseignants",
              href: "/claude-code/applications/logiciels",
              icon: Package,
              description: "Sommaire de tous les logiciels enseignants"
            },
          ]
        },
        {
          title: "Créer des documents",
          isCategory: true,
          icon: FileText,
          description: "Questions flash, Typst, devoirs, Word, Moodle",
          presentations: [
            {
              title: "QF-Studio",
              href: "/claude-code/applications/logiciels/qf-studio",
              icon: Monitor,
              description: "Windows — questions flash, mise à jour automatique"
            },
            {
              title: "Écriture Typst",
              href: "/claude-code/applications/logiciels/ecriture-typst",
              icon: FileCode2,
              description: "À télécharger — cours et fiches en Typst, avec IA"
            },
            {
              title: "Exos Lombards",
              href: "/claude-code/applications/logiciels/exos-lombards",
              icon: Monitor,
              description: "Windows — fiches et devoirs depuis vos exercices LaTeX"
            },
            {
              title: "Loiseau Generator",
              href: "/claude-code/applications/logiciels/loiseau-generator",
              icon: FileCode2,
              description: "Navigateur — documents Word mis en page"
            },
            {
              title: "Stats DataGouv",
              href: "/claude-code/applications/logiciels/stats-datagouv",
              icon: FileCode2,
              description: "Navigateur — exercices de stats sur données réelles"
            },
            {
              title: "Générateur H5P / Moodle",
              href: "/claude-code/applications/logiciels/h5p-moodle",
              icon: FileCode2,
              description: "Navigateur — activités interactives pour Moodle"
            },
          ]
        },
        {
          title: "Gérer la classe",
          isCategory: true,
          icon: GraduationCap,
          description: "Plan de classe, rôles, rythme de la séance",
          presentations: [
            {
              title: "Gestion de classes",
              href: "/claude-code/applications/logiciels/gestion-classes",
              icon: Monitor,
              description: "Windows — plan de classe et rôles des élèves"
            },
            {
              title: "Activité-Timer",
              href: "/claude-code/applications/logiciels/activite-timer",
              icon: Monitor,
              description: "Windows — minuteur à projeter en classe"
            },
          ]
        },
        {
          title: "Ressources prêtes à l'emploi",
          isCategory: true,
          icon: Video,
          description: "Capsules vidéo et fiches à projeter",
          presentations: [
            {
              title: "Tuiles algébriques",
              href: "/claude-code/applications/logiciels/tuiles-algebriques",
              icon: FileVideo2,
              description: "Dix capsules et dix fiches"
            },
          ]
        },
      ]
    },
    {
      title: "Téléchargements",
      href: "/claude-code/downloads",
      icon: Download,
      featured: true, // Item mis en avant
      submenu: [
        {
          title: "Packages IA",
          href: "/claude-code/download-ai-packages",
          icon: Package,
          description: "Setups Claude Code prêts à l'emploi",
          highlighted: "cosmic"
        },
        {
          title: "Packages LaTeX",
          href: "/claude-code/download-latex-packages",
          icon: FileText,
          description: "bfcours prêt à installer pour MikTeX",
          highlighted: "cosmic"
        },
        {
          title: "Packages Typst",
          href: "/claude-code/download-typst-packages",
          icon: FileCode2,
          description: "farfadet : 25 paquets Typst pour les maths",
          highlighted: "cosmic"
        },
        {
          title: "Tous les téléchargements",
          href: "/claude-code/downloads",
          icon: Download,
          description: "Configurations et ressources"
        },
      ]
    },
    {
      title: "Divers",
      href: "/about",
      icon: AlignJustify,
      submenu: [
        {
          title: "Qui suis-je ?",
          href: "/about",
          icon: BookOpen,
          description: "À propos de moi et de ce projet"
        },
        {
          title: "Changelog",
          href: "/changelog",
          icon: History,
          description: "Historique des modifications"
        },
      ]
    },
  ]

  // Logique simplifiée : une seule hitbox rectangulaire globale
  const clearCloseTimeout = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current)
      closeTimeoutRef.current = null
    }
  }

  const handleMenuEnter = (title: string) => {
    clearCloseTimeout()
    setOpenMenu(title)
  }

  const handleCategoryEnter = (categoryTitle: string) => {
    clearCloseTimeout()
    setOpenCategory(categoryTitle)
  }

  const handleNavLeave = () => {
    // Délai court car on sort vraiment de la zone
    closeTimeoutRef.current = setTimeout(() => {
      setOpenMenu(null)
      setOpenCategory(null)
    }, 300)
  }

  // Fonction helper pour grouper les items par catégorie
  const groupItemsByCategory = (items: any[]) => {
    const grouped = new Map<string, any[]>()
    items.forEach(item => {
      const category = (item as any).category || 'Autre'
      if (!grouped.has(category)) {
        grouped.set(category, [])
      }
      grouped.get(category)!.push(item)
    })
    return grouped
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-cosmic-800/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo et bouton animation */}
          <div className="flex items-center gap-2 sm:gap-3 flex-1 sm:flex-initial min-w-0">
            <Link href="/" className="flex items-center gap-2 font-bold text-xl min-w-0">
              <div className="w-8 h-8 rounded-lg cosmic-gradient flex items-center justify-center flex-shrink-0">
                <Code2 className="w-5 h-5 text-white" />
              </div>
              <span className="hidden sm:inline-block glow-text truncate">
                IA & Enseignement
              </span>
            </Link>

            {/* Bouton pour changer l'animation de fond */}
            <button
              onClick={cycleAnimation}
              className="group relative flex items-center gap-2 px-2 sm:px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 text-muted-foreground hover:text-foreground hover:bg-cosmic-900/30 border border-transparent hover:border-cosmic-700/50 flex-shrink-0"
              title={""}
            >
              <Shuffle className="w-4 h-4 transition-transform group-hover:rotate-180 duration-500" />
              <span className="hidden lg:inline-block text-xs whitespace-nowrap">Animation</span>

              {/* Tooltip avec le nom de l'animation */}
              {currentAnimationInfo && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 px-3 py-2 bg-background/95 backdrop-blur-sm rounded-lg shadow-xl border border-cosmic-700/50 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                  <div className="text-xs font-medium text-cosmic-300">Animation : {currentAnimationInfo.name}</div>
                  <div className="text-[10px] text-muted-foreground mt-0.5">{currentAnimationInfo.secret}</div>
                </div>
              )}
            </button>

            {/* Bouton recherche */}
            <Link
              href="/recherche"
              className="group relative flex items-center gap-2 px-2 sm:px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 text-muted-foreground hover:text-foreground hover:bg-cosmic-900/30 border border-transparent hover:border-cosmic-700/50 flex-shrink-0"
              title="Rechercher"
            >
              <Search className="w-4 h-4 transition-transform group-hover:scale-110 duration-300" />
              <span className="hidden lg:inline-block text-xs whitespace-nowrap">Recherche</span>
            </Link>
          </div>

          {/* Navigation Desktop avec zone globale */}
          <div
            className="hidden md:block relative"
            onMouseLeave={handleNavLeave}
          >
            <nav className="flex items-center gap-0.5 lg:gap-1">
            {navItems.map((item, itemIndex) => {
              const Icon = item.icon
              const isActive = pathname === item.href ||
                               (item.href !== "/" && pathname.startsWith(item.href))
              const hasSubmenu = item.submenu && item.submenu.length > 0
              const isFeatured = (item as any).featured
              const isAccent = (item as any).accent
              const badge = (item as any).badge as string | undefined

              // Positionner à droite pour la moitié droite des éléments (évite débordement)
              const shouldAlignRight = itemIndex >= Math.ceil(navItems.length / 2)

              return (
                <div
                  key={item.href}
                  className="relative group"
                  onMouseEnter={() => hasSubmenu && handleMenuEnter(item.title)}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "inline-flex items-center gap-1.5 px-2 py-2 lg:px-3 rounded-md text-sm font-medium transition-all duration-200 relative",
                      isActive
                        ? "bg-cosmic-900/50 text-cosmic-300 border border-cosmic-700"
                        : isFeatured
                        ? "text-foreground border border-cosmic-600/40 hover:border-cosmic-500/60 hover:bg-cosmic-900/30 hover:shadow-[0_0_12px_rgba(139,92,246,0.15)]"
                        : "text-muted-foreground hover:text-foreground hover:bg-cosmic-900/30",
                      isAccent && "border border-amber-400/60 bg-gradient-to-r from-amber-500/20 to-cosmic-600/30 text-foreground font-semibold shadow-[0_0_14px_rgba(251,191,36,0.25)] hover:border-amber-300/80 hover:from-amber-500/30"
                    )}
                  >
                    <Icon className={cn("w-4 h-4 lg:w-5 lg:h-5", isFeatured && "text-cosmic-400", isAccent && "text-amber-300")} />
                    {/* Label visible sur grands écrans */}
                    <span className="hidden xl:inline text-xs font-medium">{item.title}</span>
                    {badge && (
                      <span className="hidden lg:inline-block rounded-full bg-amber-400 px-1.5 py-0.5 text-[10px] font-bold uppercase leading-none tracking-wide text-slate-900">
                        {badge}
                      </span>
                    )}
                    {hasSubmenu && (
                      <ChevronDown
                        className={cn(
                          "w-3 h-3 transition-transform duration-200",
                          openMenu === item.title && "rotate-180"
                        )}
                      />
                    )}
                  </Link>

                  {/* Submenu Dropdown */}
                  {hasSubmenu && openMenu === item.title && (
                    <div
                      className={cn(
                        "absolute top-full pt-2 z-50",
                        // Positionner à droite pour la moitié droite du menu
                        shouldAlignRight ? "right-0" : "left-0"
                      )}
                    >
                      <div className={cn(
                        "w-64 lg:w-72 max-w-[calc(100vw-2rem)] bg-background/95 backdrop-blur-sm rounded-lg shadow-xl border border-cosmic-700/50 p-2 animate-in fade-in slide-in-from-top-2 duration-150",
                        (item as any).isMultiLevel ? "" : "max-h-[80vh] overflow-y-auto"
                      )}>
                      {/* Header du dropdown avec le titre de la catégorie */}
                      <div className="px-3 py-2 mb-2 border-b border-cosmic-800/50">
                        <div className="flex items-center gap-2">
                          <Icon className={cn("w-5 h-5", isFeatured && "text-cosmic-400")} />
                          <span className="font-semibold text-foreground">{item.title}</span>
                        </div>
                      </div>

                      {(item as any).isMultiLevel ? (
                        // Menu à 2 niveaux pour les présentations
                        <>
                          {item.submenu!.map((category: any, categoryIdx: number) => {
                            const CategoryIcon = category.icon
                            return (
                              <div
                                key={category.title}
                                className="relative"
                                onMouseEnter={() => handleCategoryEnter(category.title)}
                              >
                                <div
                                  className={cn(
                                    "flex items-start gap-3 px-3 py-2.5 rounded-md transition-colors cursor-pointer",
                                    openCategory === category.title
                                      ? "bg-cosmic-900/70 text-cosmic-300"
                                      : "hover:bg-cosmic-900/50"
                                  )}
                                >
                                  <CategoryIcon className="w-5 h-5 mt-0.5 flex-shrink-0 text-cosmic-400" />
                                  <div className="flex-1">
                                    <div className="font-medium text-sm">{category.title}</div>
                                    <div className="text-xs text-muted-foreground">
                                      {category.description}
                                    </div>
                                  </div>
                                  <ChevronDown className="w-4 h-4 mt-1 rotate-90 flex-shrink-0" />
                                </div>

                                {/* Sous-menu latéral pour les présentations de la catégorie */}
                                {openCategory === category.title && category.presentations && (
                                  <div
                                    className="absolute top-0 right-full pr-2"
                                  >
                                    <div className="w-64 lg:w-72 max-w-[calc(100vw-2rem)] bg-background/95 backdrop-blur-sm rounded-lg shadow-xl border border-cosmic-700/50 p-2 duration-150 max-h-[80vh] overflow-y-auto z-[100] animate-in fade-in slide-in-from-right-2">

                                    {category.presentations.map((presentation: any) => {
                                      const PresIcon = presentation.icon
                                      const isPresActive = pathname === presentation.href

                                      return (
                                        <Link
                                          key={presentation.href}
                                          href={presentation.href}
                                          className={cn(
                                            "flex items-start gap-3 px-3 py-2.5 rounded-md transition-colors",
                                            isPresActive
                                              ? "bg-cosmic-900/70 text-cosmic-300"
                                              : "hover:bg-cosmic-900/50"
                                          )}
                                        >
                                          <PresIcon className="w-5 h-5 mt-0.5 flex-shrink-0 text-cosmic-400" />
                                          <div>
                                            <div className="font-medium text-sm">{presentation.title}</div>
                                            <div className="text-xs text-muted-foreground">
                                              {presentation.description}
                                            </div>
                                          </div>
                                        </Link>
                                      )
                                    })}
                                    </div>
                                  </div>
                                )}
                              </div>
                            )
                          })}
                        </>
                      ) : (
                        // Menu standard avec groupement par catégories
                        <>
                          {(() => {
                            const groupedItems = groupItemsByCategory(item.submenu!)
                            const categories = Array.from(groupedItems.keys())

                            return categories.map((category, categoryIndex) => (
                              <div key={category}>
                                {categories.length > 1 && (
                                  <div className="px-3 py-2 text-xs font-semibold text-cosmic-400 uppercase tracking-wide">
                                    {category}
                                  </div>
                                )}
                                {groupedItems.get(category)!.map((subItem) => {
                                  const SubIcon = subItem.icon
                                  const isSubActive = pathname === subItem.href
                                  const highlighted = (subItem as any).highlighted

                                  return (
                                    <Link
                                      key={subItem.href}
                                      href={subItem.href}
                                      className={cn(
                                        "flex items-start gap-3 px-3 py-2.5 rounded-md transition-colors",
                                        isSubActive
                                          ? "bg-cosmic-900/70 text-cosmic-300"
                                          : highlighted === "emerald"
                                          ? "bg-emerald-950/40 border border-emerald-700/50 hover:bg-emerald-900/50 hover:border-emerald-600/50"
                                          : highlighted === "cosmic"
                                          ? "bg-cosmic-950/40 border border-cosmic-700/50 hover:bg-cosmic-900/50 hover:border-cosmic-600/50"
                                          : highlighted === "nebula"
                                          ? "bg-purple-950/40 border border-purple-700/50 hover:bg-purple-900/50 hover:border-purple-600/50"
                                          : "hover:bg-cosmic-900/50"
                                      )}
                                    >
                                      <SubIcon className={cn(
                                        "w-5 h-5 mt-0.5 flex-shrink-0",
                                        highlighted === "emerald" ? "text-emerald-400" :
                                        highlighted === "cosmic" ? "text-cosmic-400" :
                                        highlighted === "nebula" ? "text-purple-400" : "text-cosmic-400"
                                      )} />
                                      <div>
                                        <div className={cn(
                                          "font-medium text-sm",
                                          highlighted === "emerald" && "text-emerald-300",
                                          highlighted === "cosmic" && "text-cosmic-300",
                                          highlighted === "nebula" && "text-purple-300"
                                        )}>{subItem.title}</div>
                                        <div className="text-xs text-muted-foreground">
                                          {subItem.description}
                                        </div>
                                      </div>
                                    </Link>
                                  )
                                })}
                                {categoryIndex < categories.length - 1 && (
                                  <div className="my-2 border-t border-cosmic-800/50" />
                                )}
                              </div>
                            ))
                          })()}
                        </>
                      )}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
            </nav>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => {
              setMobileMenuOpen(!mobileMenuOpen)
              if (mobileMenuOpen) {
                setOpenMobileSubmenu(null)
              }
            }}
            className="md:hidden p-2 text-muted-foreground hover:text-foreground"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-cosmic-800/50 animate-in slide-in-from-top duration-200 max-h-[calc(100vh-5rem)] overflow-y-auto">
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => {
                const Icon = item.icon
                const isActive = pathname === item.href ||
                                 (item.href !== "/" && pathname.startsWith(item.href))
                const hasSubmenu = item.submenu && item.submenu.length > 0
                const isFeatured = (item as any).featured
                const isMultiLevel = (item as any).isMultiLevel
                const isAccent = (item as any).accent
                const badge = (item as any).badge as string | undefined

                return (
                  <div key={item.href}>
                    {hasSubmenu ? (
                      <button
                        onClick={() => setOpenMobileSubmenu(openMobileSubmenu === item.title ? null : item.title)}
                        className={cn(
                          "w-full flex items-center justify-between gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200",
                          isActive
                            ? "bg-cosmic-900/50 text-cosmic-300 border border-cosmic-700"
                            : isFeatured
                            ? "text-foreground border border-cosmic-600/40 hover:border-cosmic-500/60 hover:bg-cosmic-900/30"
                            : "text-muted-foreground hover:text-foreground hover:bg-cosmic-900/30",
                          isAccent && "border border-amber-400/60 bg-gradient-to-r from-amber-500/20 to-cosmic-600/30 text-foreground font-semibold"
                        )}
                      >
                        <div className="flex items-center gap-2">
                          <Icon className={cn("w-4 h-4", isFeatured && "text-cosmic-400", isAccent && "text-amber-300")} />
                          <span>{item.title}</span>
                          {badge && (
                            <span className="rounded-full bg-amber-400 px-1.5 py-0.5 text-[10px] font-bold uppercase leading-none tracking-wide text-slate-900">
                              {badge}
                            </span>
                          )}
                        </div>
                        <ChevronDown
                          className={cn(
                            "w-4 h-4 transition-transform duration-200",
                            openMobileSubmenu === item.title && "rotate-180"
                          )}
                        />
                      </button>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={cn(
                          "flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200",
                          isActive
                            ? "bg-cosmic-900/50 text-cosmic-300 border border-cosmic-700"
                            : isFeatured
                            ? "text-foreground border border-cosmic-600/40 hover:border-cosmic-500/60 hover:bg-cosmic-900/30"
                            : "text-muted-foreground hover:text-foreground hover:bg-cosmic-900/30"
                        )}
                      >
                        <Icon className={cn("w-4 h-4", isFeatured && "text-cosmic-400")} />
                        <span>{item.title}</span>
                      </Link>
                    )}

                    {/* Mobile Submenu */}
                    {hasSubmenu && openMobileSubmenu === item.title && (
                      <div className="ml-4 mt-1 space-y-1 animate-in slide-in-from-top-2 duration-200">
                        {isMultiLevel ? (
                          // Menu à 2 niveaux pour les présentations
                          item.submenu!.map((category: any) => {
                            const CategoryIcon = category.icon
                            return (
                              <div key={category.title} className="mb-3">
                                {/* En-tête de catégorie */}
                                <div className="flex items-start gap-2 px-3 py-2 text-xs font-semibold text-cosmic-400 uppercase tracking-wide">
                                  <CategoryIcon className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                  <div>
                                    <div>{category.title}</div>
                                    {category.description && (
                                      <div className="text-[10px] text-muted-foreground font-normal normal-case mt-0.5">
                                        {category.description}
                                      </div>
                                    )}
                                  </div>
                                </div>

                                {/* Présentations de la catégorie */}
                                <div className="ml-3 space-y-0.5">
                                  {category.presentations?.map((presentation: any) => {
                                    const PresIcon = presentation.icon
                                    const isPresActive = pathname === presentation.href

                                    return (
                                      <Link
                                        key={presentation.href}
                                        href={presentation.href}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className={cn(
                                          "flex items-start gap-2 px-3 py-2 rounded-md text-sm transition-colors",
                                          isPresActive
                                            ? "bg-cosmic-900/70 text-cosmic-300"
                                            : "text-muted-foreground hover:bg-cosmic-900/50"
                                        )}
                                      >
                                        <PresIcon className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                        <div className="flex-1 min-w-0">
                                          <div className="font-medium text-sm truncate">{presentation.title}</div>
                                          {presentation.description && (
                                            <div className="text-xs text-muted-foreground line-clamp-2">
                                              {presentation.description}
                                            </div>
                                          )}
                                        </div>
                                      </Link>
                                    )
                                  })}
                                </div>
                              </div>
                            )
                          })
                        ) : (
                          // Menu standard avec groupement par catégories
                          (() => {
                            const groupedItems = groupItemsByCategory(item.submenu!)
                            const categories = Array.from(groupedItems.keys())

                            return categories.map((category, categoryIndex) => (
                              <div key={category}>
                                {categories.length > 1 && (
                                  <div className="px-3 py-1.5 text-xs font-semibold text-cosmic-400 uppercase tracking-wide">
                                    {category}
                                  </div>
                                )}
                                {groupedItems.get(category)!.map((subItem) => {
                                  const SubIcon = subItem.icon
                                  const isSubActive = pathname === subItem.href
                                  const highlighted = (subItem as any).highlighted

                                  return (
                                    <Link
                                      key={subItem.href}
                                      href={subItem.href}
                                      onClick={() => setMobileMenuOpen(false)}
                                      className={cn(
                                        "flex items-start gap-2 px-3 py-2 rounded-md text-sm transition-colors",
                                        isSubActive
                                          ? "bg-cosmic-900/70 text-cosmic-300"
                                          : highlighted === "emerald"
                                          ? "bg-emerald-950/40 border border-emerald-700/50 text-emerald-300"
                                          : highlighted === "cosmic"
                                          ? "bg-cosmic-950/40 border border-cosmic-700/50 text-cosmic-300"
                                          : highlighted === "nebula"
                                          ? "bg-purple-950/40 border border-purple-700/50 text-purple-300"
                                          : "text-muted-foreground hover:bg-cosmic-900/50"
                                      )}
                                    >
                                      <SubIcon className={cn(
                                        "w-4 h-4 mt-0.5 flex-shrink-0",
                                        highlighted === "emerald" ? "text-emerald-400" :
                                        highlighted === "cosmic" ? "text-cosmic-400" :
                                        highlighted === "nebula" ? "text-purple-400" : ""
                                      )} />
                                      <div className="flex-1 min-w-0">
                                        <div className="font-medium text-sm truncate">{subItem.title}</div>
                                        {subItem.description && (
                                          <div className="text-xs text-muted-foreground line-clamp-2">
                                            {subItem.description}
                                          </div>
                                        )}
                                      </div>
                                    </Link>
                                  )
                                })}
                                {categoryIndex < categories.length - 1 && (
                                  <div className="my-1 border-t border-cosmic-800/50" />
                                )}
                              </div>
                            ))
                          })()
                        )}
                      </div>
                    )}
                  </div>
                )
              })}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
