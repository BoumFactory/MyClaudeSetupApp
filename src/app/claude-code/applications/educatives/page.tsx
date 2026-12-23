import { FileText, ExternalLink, Code2, GraduationCap, Play, BookOpen, Download, Terminal, Database, MessageSquare, HelpCircle, CheckCircle, Eye, Headphones } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AddToCartButton } from "@/components/cart/AddToCartButton"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Applications Éducatives",
  description: "Découvrez les applications éducatives créées avec Claude Code pour l'enseignement",
}

/** Applications pour les élèves en un seul fichier HTML, à télécharger ou à ouvrir en ligne. */
const applicationsEleves = [
  {
    id: "tables-multiplication",
    titre: "Tables de multiplication en capsules",
    icone: Headphones,
    description:
      "L'élève compose sa capsule : une question, un temps pour répondre dans sa tête, puis la réponse. Il l'écoute ou la regarde, puis l'emporte.",
    fichier: "/download/Applications_educatives/tables-multiplication/tables-multiplication.html",
    poids: "2,4 Mo",
    image: "/images/applications/tables-multiplication.webp",
    alt: "Tables en capsules : le choix des tables et des réglages à gauche, l'aperçu de la capsule à droite",
    points: [
      "Les tables de 1 à 10, au choix, et même produit par produit.",
      "Temps de réponse, durée et questions surprises se règlent. Deux points de départ : « J'apprends » et « Je révise ».",
      "Questions et réponses lues à voix haute, avec deux voix de synthèse.",
      "La capsule se télécharge en audio MP3, en vidéo ou en page animée.",
    ],
    note: "Rien à installer, aucun compte : tout se fabrique dans le navigateur, sans rien envoyer sur Internet.",
  },
  {
    id: "recueil-prompts",
    titre: "Prompts IA pour les élèves",
    icone: MessageSquare,
    description:
      "L'élève choisit sa classe et son besoin, remplit quelques cases, puis copie un prompt complet dans l'IA autorisée par son établissement. L'IA devient un tuteur, pas une machine à réponses.",
    fichier: "/download/Applications_educatives/recueil-prompts/recueil-prompts-ia-eleves.html",
    poids: "0,5 Mo",
    image: "/images/applications/recueil-prompts.webp",
    alt: "Écran d'accueil du recueil : l'élève choisit sa classe, de la 6e à la Terminale",
    points: [
      "16 cartes : « Je bloque sur un exercice », « Trouver mon erreur », « Réviser avant un contrôle »…",
      "De la 6e à la Terminale, avec les chapitres et les compétences de chaque classe.",
      "Des règles écrites dans le prompt : une question à la fois, sans donner la réponse.",
      "Des cartes pour apprendre à vérifier une réponse de l'IA et à déclarer son usage.",
    ],
    note: "Un double-clic sur le fichier suffit : rien à installer, aucun compte. Rappelez aux élèves de n'écrire aucune donnée personnelle dans les cases.",
  },
]

/**
 * Page des applications éducatives créées avec Claude Code
 */
export default function ApplicationsEducativesPage() {
  // Applications Flask
  const applications = [
    {
      id: "second-degre",
      title: "Second Degré - Partie 2",
      description:
        "Application interactive pour l'apprentissage des équations du second degré (signe, tableau de variations, extremum)",
      technologies: ["Python", "Flask", "HTML/CSS", "JavaScript"],
      path: "/download/Applications_educatives/app_second_degre_partie2",
    },
  ]

  // Animations interactives
  const animations = [
    {
      id: "produit-scalaire",
      title: "Produit Scalaire",
      description: "Animation interactive pour visualiser et comprendre le produit scalaire de deux vecteurs",
      technologies: ["HTML", "CSS", "JavaScript"],
      viewPath: "/download/Applications_educatives/animations/produit_scalaire.html",
      downloadPath: "/download/Applications_educatives/animations/produit_scalaire.html",
    },
    {
      id: "trigo",
      title: "Trigonométrie",
      description: "Animation du cercle trigonométrique avec visualisation des fonctions sin, cos et tan",
      technologies: ["HTML", "CSS", "JavaScript"],
      viewPath: "/download/Applications_educatives/animations/animation_trigo.html",
      downloadPath: "/download/Applications_educatives/animations/animation_trigo.html",
    },
  ]

  // Applications Tauri (exécutables standalone)
  const tauriApps = [
    {
      id: "global-revision",
      title: "Application de Révisions",
      description: "Application de révision multi-matières avec QCM et questions à réponse libre. Support LaTeX pour les maths, coloration syntaxique pour le code.",
      technologies: ["Tauri", "Rust", "HTML/JS", "MathJax"],
      features: [
        "QCM et questions libres",
        "Support LaTeX (formules maths)",
        "Statistiques de révision",
        "Import de questions via JSON"
      ],
      downloadPath: "/download/Applications_educatives/global_revision_app",
      screenshots: [
        "/download/Applications_educatives/global_revision_app/preview-1.png",
        "/download/Applications_educatives/global_revision_app/preview-2.png"
      ],
      exeName: "revision-app.exe",
      dataFile: "questions.json",
    },
  ]

  // Notebooks Jupyter
  const notebooks = [
    {
      id: "python-lycee",
      title: "Python pour le Lycée",
      description: "Notebook Jupyter pour apprendre Python dans le contexte des mathématiques au lycée",
      technologies: ["Python", "Jupyter", "NumPy", "Matplotlib"],
      viewPath: "/download/Applications_educatives/notebooks/python-lycee.html",
      downloadPath: "/download/Applications_educatives/notebooks/python-lycee.html",
    },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="text-center space-y-4">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl cosmic-gradient mb-4">
          <GraduationCap className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold glow-text">
          Applications Éducatives
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Applications interactives créées avec Claude Code pour l'apprentissage
          des mathématiques
        </p>
      </section>

      {/* Disclaimer */}
      <section className="glass-card rounded-xl p-6 border-l-4 border-cosmic-400">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-lg bg-cosmic-900/50 flex items-center justify-center flex-shrink-0">
            <FileText className="w-5 h-5 text-cosmic-400" />
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold text-cosmic-400">Note importante</h3>
            <p className="text-sm text-muted-foreground">
              Cette section est en cours de développement. La fonctionnalité permettant de créer
              des applications éducatives avec Claude Code est sortie récemment.
              De nouvelles applications seront progressivement ajoutées à l'avenir.
            </p>
          </div>
        </div>
      </section>

      {/* Applications pour les élèves : un fichier HTML autonome chacune */}
      {applicationsEleves.map((app) => (
        <section key={app.id} id={app.id} className="scroll-mt-24 glass-card rounded-xl border-2 border-cosmic-500/30 p-6 md:p-8 space-y-6">
          <div className="space-y-2">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <app.icone className="w-6 h-6 text-cosmic-400 flex-shrink-0" />
              {app.titre}
            </h2>
            <p className="text-muted-foreground">{app.description}</p>
          </div>
          <div className="grid lg:grid-cols-2 gap-6 items-start">
            <a href={app.image} target="_blank" rel="noopener noreferrer" title="Ouvrir l'image en grand">
              <Image
                src={app.image}
                alt={app.alt}
                width={1280}
                height={860}
                sizes="(min-width: 1024px) 560px, 100vw"
                className="h-auto w-full rounded-xl border border-white/20"
              />
            </a>
            <div className="space-y-5">
              <ul className="space-y-2.5 text-gray-300">
                {app.points.map((texte) => (
                  <li key={texte} className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-cosmic-400 mt-1 flex-shrink-0" />
                    <span>{texte}</span>
                  </li>
                ))}
              </ul>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                <Button asChild variant="cosmic">
                  <a href={app.fichier} download>
                    <Download className="w-4 h-4 mr-2" />
                    Télécharger (HTML, {app.poids})
                  </a>
                </Button>
                <Button asChild variant="outline">
                  <a href={app.fichier} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Ouvrir dans le navigateur
                  </a>
                </Button>
              </div>
              <p className="text-sm text-gray-400">{app.note}</p>
            </div>
          </div>
        </section>
      ))}

      {/* Liste des applications Flask */}
      {applications.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Applications Flask</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {applications.map((app) => (
              <Card key={app.id} className="glass-card hover:scale-105 transition-all duration-300">
                <CardHeader>
                  <div className="flex items-start justify-between gap-2">
                    <div className="w-12 h-12 rounded-lg nebula-gradient flex items-center justify-center flex-shrink-0">
                      <Code2 className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <CardTitle>{app.title}</CardTitle>
                  <CardDescription>{app.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {app.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-xs rounded-md bg-cosmic-900/50 border border-cosmic-700 text-cosmic-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <AddToCartButton
                      item={{ id: app.id, name: app.title, type: 'app', path: app.path, description: app.description }}
                      variant="cosmic"
                      className="flex-1"
                    />
                    <Button asChild variant="ghost" size="sm">
                      <Link href="/claude-code/downloads">
                        <Download className="w-4 h-4 mr-1" />
                        <span className="text-xs">Page de telechargement</span>
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* Applications Tauri */}
      {tauriApps.length > 0 && (
        <section className="space-y-6">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Terminal className="w-6 h-6 text-purple-400" />
            Applications Standalone (Tauri)
          </h2>
          <p className="text-muted-foreground">
            Applications de bureau légères construites avec Tauri (Rust + Web).
            <span className="block mt-1 text-purple-400">
              Exécutables autonomes à distribuer aux élèves avec leurs fichiers de données.
            </span>
          </p>

          {/* Comment utiliser */}
          <div className="glass-card rounded-xl p-6 border-l-4 border-purple-500">
            <h3 className="font-semibold text-purple-400 mb-3 flex items-center gap-2">
              <HelpCircle className="w-5 h-5" />
              Comment distribuer aux élèves ?
            </h3>
            <ol className="text-sm text-muted-foreground space-y-2 list-decimal list-inside">
              <li>
                Téléchargez le dossier de l'application depuis la{" "}
                <Link href="/claude-code/downloads" className="text-purple-400 hover:underline">
                  page de téléchargement
                </Link>
              </li>
              <li>
                Donnez aux élèves le fichier <code className="px-1 bg-slate-900 rounded text-purple-300">.exe</code> et le fichier <code className="px-1 bg-slate-900 rounded text-purple-300">.json</code> correspondant
              </li>
              <li>
                Les deux fichiers doivent être dans le <strong>même dossier</strong>
              </li>
              <li>
                L'élève double-clique sur le <code className="px-1 bg-slate-900 rounded text-purple-300">.exe</code> pour lancer l'application
              </li>
            </ol>
            <div className="mt-4 p-3 bg-purple-950/30 border border-purple-800 rounded-lg">
              <p className="text-xs text-muted-foreground">
                <strong className="text-purple-300">Personnalisation :</strong> Pour créer vos propres questionnaires,
                modifiez le fichier JSON avec vos données puis distribuez-le avec l'exécutable.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {tauriApps.map((app) => (
              <Card key={app.id} className="glass-card hover:scale-[1.02] transition-all duration-300">
                {/* Screenshots */}
                <div className={`grid ${app.screenshots.length > 1 ? 'grid-cols-2' : 'grid-cols-1'} gap-1 rounded-t-lg overflow-hidden`}>
                  {app.screenshots.map((screenshot, idx) => (
                    <a
                      key={idx}
                      href={screenshot}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block relative w-full h-36 overflow-hidden group"
                    >
                      <Image
                        src={screenshot}
                        alt={`Capture d'écran ${idx + 1} de ${app.title}`}
                        fill
                        className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-2">
                        <span className="text-white text-xs flex items-center gap-1">
                          <Eye className="w-3 h-3" />
                          Agrandir
                        </span>
                      </div>
                    </a>
                  ))}
                </div>

                <CardHeader className="pt-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center flex-shrink-0">
                      <Terminal className="w-5 h-5 text-white" />
                    </div>
                    <CardTitle className="text-lg">{app.title}</CardTitle>
                  </div>
                  <CardDescription className="text-sm">{app.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {app.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-xs rounded-md bg-purple-900/30 border border-purple-700 text-purple-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Fonctionnalités */}
                  <div className="space-y-1">
                    {app.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-muted-foreground">
                        <CheckCircle className="w-3 h-3 text-purple-400 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Fichiers */}
                  <div className="p-3 bg-slate-950/50 rounded-lg border border-slate-800">
                    <p className="text-xs text-muted-foreground mb-1">Fichiers à distribuer :</p>
                    <div className="flex flex-wrap gap-2">
                      <code className="px-2 py-1 text-xs bg-purple-950/50 rounded text-purple-300">
                        {app.exeName}
                      </code>
                      <code className="px-2 py-1 text-xs bg-slate-900 rounded text-slate-300">
                        {app.dataFile}
                      </code>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <AddToCartButton
                      item={{ id: app.id, name: app.title, type: 'app', path: app.downloadPath, description: app.description }}
                      variant="cosmic"
                      className="flex-1"
                    />
                    <Button asChild variant="ghost" size="sm">
                      <Link href="/claude-code/downloads">
                        <Download className="w-4 h-4 mr-1" />
                        <span className="text-xs">Page de telechargement</span>
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* Animations interactives */}
      {animations.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Play className="w-6 h-6 text-cosmic-400" />
            Animations Interactives
          </h2>
          <p className="text-muted-foreground">
            Animations HTML/CSS/JS autonomes pour visualiser des concepts mathématiques.
            <span className="block mt-1 text-cosmic-400">
              Produites par les agents disponibles dans la configuration Claude Code de ce site.
            </span>
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {animations.map((anim) => (
              <Card key={anim.id} className="glass-card hover:scale-105 transition-all duration-300">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center flex-shrink-0 mb-2">
                    <Play className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-lg">{anim.title}</CardTitle>
                  <CardDescription className="text-sm">{anim.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {anim.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-xs rounded-md bg-green-900/30 border border-green-700 text-green-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Button asChild variant="outline" size="sm">
                      <a href={anim.viewPath} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-1" />
                        Voir
                      </a>
                    </Button>
                    <AddToCartButton
                      item={{ id: anim.id, name: anim.title, type: 'app', path: anim.downloadPath, description: anim.description }}
                      variant="cosmic"
                      className="flex-1"
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* Notebooks Jupyter */}
      {notebooks.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-orange-400" />
            Notebooks Jupyter
          </h2>
          <p className="text-muted-foreground">
            Notebooks interactifs pour apprendre Python et les mathématiques.
            <span className="block mt-1 text-orange-400">
              Produits par les agents disponibles dans la configuration Claude Code de ce site.
            </span>
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notebooks.map((nb) => (
              <Card key={nb.id} className="glass-card hover:scale-105 transition-all duration-300">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center flex-shrink-0 mb-2">
                    <BookOpen className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-lg">{nb.title}</CardTitle>
                  <CardDescription className="text-sm">{nb.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    {nb.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 text-xs rounded-md bg-orange-900/30 border border-orange-700 text-orange-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Button asChild variant="outline" size="sm">
                      <a href={nb.viewPath} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-1" />
                        Voir
                      </a>
                    </Button>
                    <AddToCartButton
                      item={{ id: nb.id, name: nb.title, type: 'app', path: nb.downloadPath, description: nb.description }}
                      variant="cosmic"
                      className="flex-1"
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
