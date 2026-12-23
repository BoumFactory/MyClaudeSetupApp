/**
 * Fichiers de l'application d'exemple « entraineur-fractions », construite et testée avec Node.
 * Si vous changez un fichier ici, rejouez l'exemple : build.mjs, puis tests.mjs.
 */
export const FICHIERS = {
  "src/index.html": `<!doctype html>
<html lang="fr">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Entraîneur de fractions</title>
  <!-- ICI LE CSS -->
</head>
<body>
  <main>
    <h1>Simplifier une fraction</h1>
    <p id="avancement"></p>

    <form id="formulaire">
      <p class="fraction">
        <span id="numerateur"></span>
        <span id="denominateur"></span>
      </p>
      <label for="reponse">Fraction irréductible égale :</label>
      <input id="reponse" autocomplete="off" placeholder="par exemple 2/3">
      <button id="bouton">Valider</button>
    </form>

    <p id="message" role="status"></p>
  </main>
  <!-- ICI LE JS -->
</body>
</html>`,

  "src/style.css": `body {
  margin: 0;
  background: #0f172a;
  color: #f1f5f9;
  font-family: system-ui, sans-serif;
  font-size: 1.5rem;
}

main {
  max-width: 34rem;
  margin: 2rem auto;
  padding: 0 1rem;
  text-align: center;
}

.fraction {
  display: inline-grid;
  margin: 1rem;
  font-size: 4rem;
  line-height: 1.2;
}

#denominateur {
  border-top: 4px solid currentColor;
  padding: 0 0.5rem;
}

label {
  display: block;
  margin-bottom: 0.5rem;
}

input,
button {
  padding: 0.5rem 1rem;
  border-radius: 0.5rem;
  font: inherit;
}

input {
  width: 12rem;
}

#message {
  min-height: 4rem;
}

.juste {
  color: #4ade80;
}

.presque {
  color: #fbbf24;
}

.faux {
  color: #f87171;
}`,

  "src/js/calculs.js": `// Les mathématiques. Rien ici ne touche à l'écran.

function pgcd(a, b) {
  return b === 0 ? a : pgcd(b, a % b)
}

function simplifier({ num, den }) {
  const d = pgcd(num, den)
  return { num: num / d, den: den / d }
}

function sontEgales(f, g) {
  return f.num * g.den === g.num * f.den
}`,

  "src/js/questions.js": `// Le choix des questions : c'est ici qu'on règle la difficulté.

const DENOMINATEUR_MAX = 9
const FACTEUR_MAX = 9

function entierEntre(min, max, hasard) {
  return min + Math.floor(hasard() * (max - min + 1))
}

// On part d'une fraction irréductible, puis on multiplie en haut et en bas.
function nouvelleQuestion(hasard = Math.random) {
  const den = entierEntre(2, DENOMINATEUR_MAX, hasard)
  const num = entierEntre(1, den - 1, hasard)
  const facteur = entierEntre(2, FACTEUR_MAX, hasard)
  const simple = simplifier({ num, den })
  return { num: simple.num * facteur, den: simple.den * facteur }
}`,

  "src/js/reponses.js": `// La lecture et la correction de la réponse de l'élève.

// « 2/3 » devient { num: 2, den: 3 }. Une saisie illisible donne null.
function lireFraction(texte) {
  const morceaux = texte.trim().match(/^(\\d+)\\s*\\/\\s*(\\d+)$/)
  if (!morceaux) return null
  const den = Number(morceaux[2])
  return den === 0 ? null : { num: Number(morceaux[1]), den }
}

function jugerReponse(texte, question) {
  const reponse = lireFraction(texte)
  if (!reponse) {
    return { verdict: "illisible", message: "Écrivez une fraction, par exemple 2/3." }
  }
  if (!sontEgales(reponse, question)) {
    const { num, den } = simplifier(question)
    return { verdict: "faux", message: \`Non, la réponse est \${num}/\${den}.\` }
  }
  if (pgcd(reponse.num, reponse.den) > 1) {
    return { verdict: "presque", message: "Égale, mais on peut encore simplifier." }
  }
  return { verdict: "juste", message: "Bravo !" }
}`,

  "src/js/ecran.js": `// L'écran : afficher la question, lire la réponse, compter les points.

const QUESTIONS_PAR_SERIE = 10
const element = (id) => document.getElementById(id)

let question
let numero = 0
let score = 0
let enAttente = true // true : on attend une réponse

function afficherQuestion() {
  if (numero === QUESTIONS_PAR_SERIE) {
    numero = 0
    score = 0
  }
  numero += 1
  enAttente = true
  question = nouvelleQuestion()
  element("avancement").textContent = \`Question \${numero} sur \${QUESTIONS_PAR_SERIE}\`
  element("numerateur").textContent = question.num
  element("denominateur").textContent = question.den
  element("reponse").value = ""
  element("message").textContent = ""
  element("bouton").textContent = "Valider"
  element("reponse").focus()
}

function corriger() {
  const { verdict, message } = jugerReponse(element("reponse").value, question)
  element("message").textContent = message
  element("message").className = verdict
  if (verdict === "illisible" || verdict === "presque") return // l'élève réessaie

  enAttente = false
  if (verdict === "juste") score += 1
  const fini = numero === QUESTIONS_PAR_SERIE
  if (fini) element("avancement").textContent = \`Série terminée : \${score} sur \${QUESTIONS_PAR_SERIE}\`
  element("bouton").textContent = fini ? "Nouvelle série" : "Question suivante"
}

element("formulaire").addEventListener("submit", (evenement) => {
  evenement.preventDefault()
  if (enAttente) corriger()
  else afficherQuestion()
})

afficherQuestion()`,

  "build.mjs": `// Assemble les fichiers de src/ en une seule page : dist/index.html
// Commande : node build.mjs
import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { join } from "node:path"

// L'ordre compte : ecran.js démarre l'application, il vient en dernier.
const SCRIPTS = ["calculs.js", "questions.js", "reponses.js", "ecran.js"]

const racine = import.meta.dirname
const lire = (chemin) => readFileSync(join(racine, "src", chemin), "utf8")

function remplacer(page, repere, contenu) {
  if (!page.includes(repere)) throw new Error(\`Repère introuvable dans src/index.html : \${repere}\`)
  // Une fonction, et non le texte directement : sinon « $& » serait interprété.
  return page.replace(repere, () => contenu)
}

const css = lire("style.css")
const js = SCRIPTS.map((nom) => \`// ----- \${nom} -----\\n\${lire(\`js/\${nom}\`)}\`)
  .join("\\n")
  // Un « </script> » écrit dans le code fermerait la balise trop tôt.
  .replace(/<\\/script/gi, "<\\\\/script")

let page = lire("index.html")
page = remplacer(page, "<!doctype html>", "<!doctype html>\\n<!-- Fabriqué par build.mjs. Ne pas modifier : changer src/ puis reconstruire. -->")
page = remplacer(page, "<!-- ICI LE CSS -->", \`<style>\\n\${css}</style>\`)
page = remplacer(page, "<!-- ICI LE JS -->", \`<script>\\n\${js}</script>\`)

mkdirSync(join(racine, "dist"), { recursive: true })
writeFileSync(join(racine, "dist", "index.html"), page, "utf8")
console.log(\`dist/index.html : \${page.split("\\n").length} lignes, \${Math.round(Buffer.byteLength(page) / 1024)} Ko\`)`,

  "tests.mjs": `// Vérifie les calculs et la correction, sans ouvrir la page.
// Commande : node tests.mjs
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"

const code = ["calculs.js", "questions.js", "reponses.js"]
  .map((nom) => readFileSync(join(import.meta.dirname, "src", "js", nom), "utf8"))
  .join("\\n")
const { pgcd, nouvelleQuestion, jugerReponse } = new Function(
  \`\${code}\\nreturn { pgcd, nouvelleQuestion, jugerReponse }\`,
)()

const verdict = (texte) => jugerReponse(texte, { num: 12, den: 18 }).verdict
assert.equal(verdict("2/3"), "juste")
assert.equal(verdict(" 2 / 3 "), "juste")
assert.equal(verdict("4/6"), "presque")
assert.equal(verdict("3/4"), "faux")
assert.equal(verdict("deux tiers"), "illisible")
assert.equal(verdict("2/0"), "illisible")

// 10 000 questions au hasard : toutes doivent être simplifiables.
for (let i = 0; i < 10000; i++) {
  const { num, den } = nouvelleQuestion()
  assert.ok(num < den && pgcd(num, den) > 1, \`question incorrecte : \${num}/\${den}\`)
}

console.log("Tous les tests passent.")`,
} as const

export type NomFichier = keyof typeof FICHIERS

export function compterLignes(nom: NomFichier): number {
  return FICHIERS[nom].split("\n").length
}

/** Longueur mesurée de dist/index.html, fabriqué par build.mjs. */
export const LIGNES_DIST = 198
