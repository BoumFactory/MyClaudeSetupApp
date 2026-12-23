/** Prompts et fichiers montrés dans le tutoriel « Première application en Go ». */

export const PROMPT_INSTALLATION = `Prépare mon ordinateur Windows pour créer des applications en Go :
- installe Go avec winget (identifiant GoLang.Go) ;
- vérifie que Git et WebView2 sont présents, et installe ce qui manque.
Avant chaque installation, dis-moi ce que tu installes et pourquoi.
À la fin, montre-moi les versions installées.`

export const PROMPT_PROJET = `Dans ce dossier, prépare un projet Go nommé calcul-mental :
- initialise le module avec go mod init calcul-mental ;
- initialise Git, avec un .gitignore qui exclut dist/ ;
- écris un CLAUDE.md avec les conventions ci-dessous.
N'écris pas encore l'application.

Conventions :
- application de bureau pour Windows, livrée en un seul fichier exe ;
- interface en HTML, CSS et JavaScript simples, dans web/, embarquée dans l'exe avec embed ;
- serveur local sur 127.0.0.1 uniquement, port libre choisi au lancement ;
- fenêtre WebView2 avec le paquet github.com/jchv/go-webview2 ;
- un dossier par rôle dans internal/, et un main.go très court ;
- aucune erreur ignorée, des tests pour tous les calculs ;
- un script construire.ps1 qui vérifie, teste, puis produit l'exe dans dist/.`

export const PROMPT_CREATION = `Crée l'application calcul-mental en suivant le CLAUDE.md.
Ce qu'elle fait :
- je choisis le nombre de questions, la table la plus grande et le temps par question ;
- je clique sur « Commencer » : les multiplications s'affichent une par une, en très grand ;
- à la fin, toutes les questions s'affichent avec leurs réponses ;
- une question ne sort pas deux fois dans la même série.
Si un réglage est impossible, affiche un message clair en français.
Interface sombre, lisible au vidéoprojecteur depuis le fond de la salle.
Écris les tests, lance construire.ps1, puis donne-moi le chemin de l'exe et sa taille.
N'ouvre pas la fenêtre : je le ferai moi-même.`

export const PROMPT_VERIFICATION = `Vérifie l'application calcul-mental :
- lance go vet ./... et go test ./... ;
- relis le code : cherche les erreurs ignorées, les pointeurs qui peuvent être nil et les données partagées entre plusieurs requêtes sans protection ;
- regarde si un compilateur C compatible est installé. Si oui, lance aussi go test -race ./... Sinon, dis-le-moi sans rien installer.
Corrige ce que tu trouves, ajoute un test pour chaque correction et résume-moi le tout simplement.`

export const PROMPT_EXE = `Prépare la version à partager de calcul-mental :
- donne une icône simple à l'exe ;
- lance construire.ps1 ;
- donne-moi le chemin de l'exe dans dist/, sa taille et son empreinte SHA-256 ;
- écris un court LISEZMOI.txt pour mes collègues : à quoi sert l'application et comment la lancer.`

export const ITERATIONS = [
  "Enregistre mes derniers réglages et retrouve-les au prochain lancement.",
  "Ajoute les additions et les soustractions, avec une case à cocher pour chaque opération.",
  "Je veux mettre en pause avec la barre d'espace et passer à la question suivante avec la flèche droite.",
  "Ajoute une barre qui se vide pendant le temps de réflexion, sans aucun son.",
]

export const RECAPITULATIF = [
  { etape: "Installer Go", prompt: PROMPT_INSTALLATION },
  { etape: "Préparer le projet", prompt: PROMPT_PROJET },
  { etape: "Créer l'application", prompt: PROMPT_CREATION },
  { etape: "Vérifier le code", prompt: PROMPT_VERIFICATION },
  { etape: "Produire l'exe à partager", prompt: PROMPT_EXE },
]

export const CLAUDE_MD = `# Calcul mental

Application de bureau pour Windows, écrite en Go, utilisée en classe au vidéoprojecteur.

## Architecture
- main.go : démarre le serveur local et ouvre la fenêtre, rien d'autre.
- internal/calcul : fabrique les questions. Ne connaît ni le web ni la fenêtre.
- internal/serveur : relie les pages aux calculs. Écoute sur 127.0.0.1 uniquement.
- internal/fenetre : ouvre la fenêtre WebView2.
- web/ : les pages, embarquées dans l'exe avec embed.
- Une nouvelle fonction va dans le dossier de son rôle, ou dans un nouveau dossier.

## Règles de code
- Ne jamais ignorer une erreur : la traiter, ou la renvoyer avec un message clair en français.
- Vérifier qu'un pointeur n'est pas nil quand une fonction peut renvoyer nil.
- Donnée partagée entre plusieurs requêtes : la protéger avec un verrou (sync.Mutex).
- Tout calcul a son test. Préférer la bibliothèque standard à un nouveau paquet.

## Construire
- .\\construire.ps1 : go vet, go test, puis dist/calcul-mental.exe.
- Les pages sont dans l'exe : reconstruire après chaque modification de web/.
- Fermer l'application avant de reconstruire, sinon l'exe est verrouillé.
- Scripts .ps1 sans accents ; textes de l'interface en français, avec accents.
- Je lance moi-même la fenêtre : tu ne l'ouvres pas.`

export const ARBORESCENCE = `calcul-mental\\
├── CLAUDE.md               ← les conventions, pour l'agent
├── go.mod                  ← le nom du projet et ses dépendances
├── go.sum                  ← les empreintes des dépendances
├── main.go                 ← le démarrage, une quarantaine de lignes
├── construire.ps1          ← vérifie, teste, fabrique l'exe
├── internal\\
│   ├── calcul\\             ← les questions et leurs réponses
│   │   ├── calcul.go
│   │   └── calcul_test.go  ← les tests, à côté du code
│   ├── serveur\\            ← le lien entre les pages et les calculs
│   └── fenetre\\            ← la fenêtre Windows
├── web\\
│   ├── web.go              ← embarque les pages dans l'exe
│   ├── index.html
│   ├── style.css
│   └── js\\app.js
└── dist\\
    └── calcul-mental.exe   ← le seul fichier à partager`

export const WEB_GO = `// Package web embarque les pages dans le programme.
package web

import "embed"

//go:embed index.html style.css js
var Pages embed.FS`

export const CONSTRUIRE_PS1 = `# Verifie puis construit dist/calcul-mental.exe. Fichier sans accents, expres.
$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

go vet ./...
if ($LASTEXITCODE -ne 0) { exit 1 }
go test ./...
if ($LASTEXITCODE -ne 0) { exit 1 }

New-Item -ItemType Directory -Force dist | Out-Null
go build -trimpath -ldflags "-s -w -H=windowsgui" -o dist/calcul-mental.exe .
if ($LASTEXITCODE -ne 0) { exit 1 }

$taille = (Get-Item dist/calcul-mental.exe).Length / 1MB
Write-Host ("dist/calcul-mental.exe : {0:N1} Mo" -f $taille)`

export const LIENS = [
  { href: "https://go.dev/doc/install", texte: "Go : installation" },
  { href: "https://go.dev/doc/tutorial/getting-started", texte: "Go : premiers pas" },
  { href: "https://pkg.go.dev/embed", texte: "Go : embarquer des fichiers avec embed" },
  { href: "https://go.dev/doc/articles/race_detector", texte: "Go : détecter les accès concurrents (-race)" },
  { href: "https://go.dev/doc/tutorial/govulncheck", texte: "Go : chercher les failles connues avec govulncheck" },
  { href: "https://go.dev/doc/faq#virus", texte: "Go : pourquoi un antivirus peut se tromper" },
  { href: "https://pkg.go.dev/github.com/jchv/go-webview2", texte: "Le paquet go-webview2" },
]
