import { CodeBlock } from "@/components/ui/code-block"
import { Code, TitreEtape } from "./Elements"
import { compterLignes } from "./exemple-fichiers"
import { CLAUDE_MD, PROMPT_CONVERSION, PROMPT_CREATION, PROMPT_MODIFICATION, PROMPT_REGLES } from "./textes"

function Demande({ titre, prompt, children }: { titre: string; prompt: string; children: React.ReactNode }) {
  return (
    <div className="glass-card rounded-xl p-6 space-y-4">
      <h3 className="text-xl font-bold text-teal-300">{titre}</h3>
      <div className="[&_pre]:whitespace-pre-wrap [&_pre]:break-words">
        <CodeBlock language="text" filename="Prompt à copier" code={prompt} />
      </div>
      <div className="text-sm text-muted-foreground space-y-2">{children}</div>
    </div>
  )
}

export function SectionPrompts() {
  return (
    <section className="space-y-6">
      <TitreEtape numero={4} titre="Les prompts à copier" />
      <p className="text-muted-foreground">
        Dans Claude Desktop, ouvrez l&apos;onglet Code, choisissez le dossier de votre application, puis collez.
      </p>

      <Demande titre="Créer une application modulaire" prompt={PROMPT_CREATION}>
        <p>
          Pour une autre application, changez la première partie et gardez la partie « Architecture ». L&apos;agent
          n&apos;écrira pas exactement les mêmes fichiers qu&apos;ici : c&apos;est normal.
        </p>
      </Demande>

      <Demande titre="Convertir un gros fichier existant" prompt={PROMPT_CONVERSION}>
        <p>
          Remplacez <Code>mon-application.html</Code> par le nom de votre fichier. Convertissez d&apos;abord, améliorez
          ensuite : si tout change en même temps, on ne sait plus d&apos;où vient un défaut.
        </p>
        <p>
          La comparaison faite par l&apos;agent ne suffit pas. Ouvrez les deux versions côte à côte et essayez les
          mêmes gestes.
        </p>
      </Demande>

      <Demande titre="Demander une modification ciblée" prompt={PROMPT_MODIFICATION}>
        <p>
          Sur l&apos;exemple, cette modification ne touche que <Code>reponses.js</Code> (
          {compterLignes("src/js/reponses.js")} lignes). Le message devient « Égale, mais on peut encore diviser
          par 2. »
        </p>
        <p>
          Décrivez ce que vous voulez voir changer. Vous n&apos;avez pas besoin de connaître le nom du fichier.
        </p>
      </Demande>

      <Demande titre="Faire écrire les règles dans le projet" prompt={PROMPT_REGLES}>
        <p>
          Claude lit le <Code>CLAUDE.md</Code> au début de chaque session. Il sait donc où aller sans explorer tout le
          projet, et vous n&apos;avez plus à répéter la consigne. Pour l&apos;exemple, il contient ceci :
        </p>
        <CodeBlock language="markdown" filename="CLAUDE.md" code={CLAUDE_MD} />
      </Demande>
    </section>
  )
}
