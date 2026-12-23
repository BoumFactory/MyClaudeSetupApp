/* Écrit icones.js : les icônes Lucide citées dans claude.js et codex.js. Usage : node docs/maquettes/icones.mjs */
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { dirname, join } from 'node:path'

const ici = dirname(fileURLToPath(import.meta.url))
const lucide = join(ici, '../../node_modules/lucide-react/dist/esm/icons')
const source = ['claude.js', 'codex.js'].map((f) => readFileSync(join(ici, f), 'utf8')).join('\n')
const noms = [...new Set([...source.matchAll(/'([a-z][a-z0-9]*(?:-[a-z0-9]+)*)'/g)].map((m) => m[1]))]
  .filter((nom) => existsSync(join(lucide, `${nom}.js`)))

const icones = {}
for (const nom of [...noms, 'check']) {
  const { __iconNode } = await import(pathToFileURL(join(lucide, `${nom}.js`)))
  if (!__iconNode) continue
  icones[nom] = __iconNode
    .map(([balise, { key, ...attrs }]) => `<${balise} ${Object.entries(attrs).map(([k, v]) => `${k}="${v}"`).join(' ')}/>`)
    .join('')
}
writeFileSync(join(ici, 'icones.js'), `/* Généré par icones.mjs depuis lucide-react (licence ISC). */\nconst ICONES = ${JSON.stringify(icones, null, 1)}\n`)
console.log(Object.keys(icones).length, 'icônes')
