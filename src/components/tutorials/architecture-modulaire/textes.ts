/** Prompts et contenus à copier du tutoriel « Demander une application modulaire ». */

export const ARBORESCENCE = `entraineur-fractions/
├── src/                  ← LA SOURCE : on modifie ici
│   ├── index.html        ← la structure de la page
│   ├── style.css         ← l'apparence
│   └── js/
│       ├── calculs.js    ← les mathématiques
│       ├── questions.js  ← le choix des questions
│       ├── reponses.js   ← la correction
│       └── ecran.js      ← l'affichage et les boutons
├── build.mjs             ← le script qui assemble
├── tests.mjs             ← la vérification des calculs
├── CLAUDE.md             ← les règles, pour l'agent
└── dist/
    └── index.html        ← LE LIVRABLE : on partage celui-ci`

export const COMMANDES = `node build.mjs
node tests.mjs`

export const PROMPT_CREATION = `Crée une application web pour mes élèves de cinquième, dans un nouveau dossier entraineur-fractions : ils s'entraînent à simplifier des fractions.
Ce qu'elle fait :
- une fraction s'affiche, l'élève tape la fraction irréductible égale (par exemple 2/3) ;
- si la réponse est égale mais pas irréductible, l'application le dit et l'élève réessaie ;
- une série compte 10 questions, avec un score à la fin.

Architecture, dès le départ :
- le code source est dans src/, découpé par rôle : la page, le style, et un fichier JavaScript par responsabilité (calculs, choix des questions, correction, affichage) ;
- les calculs ne touchent jamais à l'écran, pour pouvoir les tester seuls ;
- un script build.mjs, court, en Node et sans aucune dépendance, assemble tout dans un seul fichier dist/index.html ;
- dist/index.html doit fonctionner hors ligne, par un simple double-clic ;
- un fichier tests.mjs vérifie les calculs et la correction ;
- un CLAUDE.md court explique cette organisation.

Construis, lance les tests, puis donne-moi le chemin du fichier à ouvrir.`

export const PROMPT_CONVERSION = `Le fichier mon-application.html contient toute mon application en un seul bloc. Convertis-le en architecture modulaire, sans changer son comportement ni son apparence.
1. Copie d'abord l'original dans sauvegarde/ et n'y touche plus.
2. Lis tout le fichier, puis propose-moi un découpage par rôle : un tableau avec chaque fichier et ce qu'il contient. Attends mon accord.
3. Déplace le code dans src/ sans le réécrire. N'améliore rien et ne corrige rien au passage : si tu vois un défaut, note-le dans une liste à part.
4. Écris un build.mjs en Node, sans dépendance, qui assemble src/ dans dist/index.html en respectant l'ordre des scripts d'origine.
5. Compare l'original et dist/index.html : même code une fois assemblé, mêmes fonctions, mêmes résultats sur quelques exemples. Montre-moi les différences qui restent et explique-les.
6. Donne-moi la liste des gestes à essayer moi-même dans les deux versions.`

export const PROMPT_MODIFICATION = `Quand la réponse est égale mais pas irréductible, je veux que le message dise par quel nombre on peut encore diviser.
Dis-moi quel fichier de src/ est concerné, ne modifie que celui-là si c'est possible, puis reconstruis et relance les tests.`

export const PROMPT_REGLES = `Écris dans le CLAUDE.md de ce projet les règles de son architecture : le rôle de chaque fichier de src/, la commande de construction, la commande de test, et l'interdiction de modifier dist/ à la main. Reste court : une trentaine de lignes au maximum.
Vérifie que chaque règle correspond bien aux fichiers qui existent. À l'avenir, mets ce plan à jour quand tu ajoutes ou renommes un fichier.`

export const CLAUDE_MD = `# Entraîneur de fractions

Application web pour des élèves de cinquième. HTML, CSS et JavaScript, sans dépendance.

## Organisation
- src/index.html : la structure de la page
- src/style.css : l'apparence
- src/js/calculs.js : les mathématiques (PGCD, simplification)
- src/js/questions.js : le choix des questions et leur difficulté
- src/js/reponses.js : la lecture et la correction des réponses
- src/js/ecran.js : l'affichage, les boutons, le score

## Règles
- Modifier src/, jamais dist/ : dist/index.html est fabriqué par build.mjs.
- Après chaque modification : node build.mjs, puis node tests.mjs.
- Lire seulement les fichiers concernés par la demande.
- Un fichier = un rôle. Un nouveau rôle = un nouveau fichier, à ajouter
  dans la liste SCRIPTS de build.mjs et dans ce plan.
- Tous les scripts finissent dans la même page : pas deux fonctions du même nom.
- Seul ecran.js touche à la page. Les autres fichiers ne font que calculer.
- dist/index.html doit rester autonome : aucun lien vers internet.`
