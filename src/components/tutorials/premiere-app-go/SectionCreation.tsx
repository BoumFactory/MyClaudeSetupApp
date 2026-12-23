import Link from "next/link"
import { Lightbulb } from "lucide-react"
import { CodeBlock } from "@/components/ui/code-block"
import { Bloc, Code, Liste, TitreEtape } from "./Elements"
import { ARBORESCENCE, ITERATIONS, PROMPT_CREATION, WEB_GO } from "./textes"

export function SectionCreation() {
  return (
    <section className="space-y-6">
      <TitreEtape numero={4} titre="Créer l'application" />

      <div className="glass-card rounded-xl p-8 space-y-6">
        <p className="text-muted-foreground">
          L&apos;exemple : une série de calcul mental projetée au tableau, puis la correction. Aucune donnée
          d&apos;élève n&apos;est nécessaire.
        </p>

        <Bloc titre="Ce que vous demandez" type="demande">
          <CodeBlock language="text" code={PROMPT_CREATION} />
        </Bloc>

        <Bloc titre="Ce que l'agent fait" type="agent">
          <Liste>
            <li>Il écrit les calculs, les pages, les tests et le script de construction.</li>
            <li>Il télécharge le paquet qui ouvre la fenêtre : il faut une connexion internet cette fois-là.</li>
            <li>
              Il fabrique <Code>dist\calcul-mental.exe</Code>. La première compilation est la plus longue.
            </li>
          </Liste>
        </Bloc>

        <Bloc titre="Comment vérifier" type="verification">
          <Liste>
            <li>
              Double-cliquez sur <Code>dist\calcul-mental.exe</Code> : une fenêtre s&apos;ouvre.
            </li>
            <li>Lancez une série courte : trois questions, deux secondes chacune. Contrôlez la correction.</li>
            <li>
              Demandez 500 questions sur les tables jusqu&apos;à 10 : un message doit refuser, car il n&apos;existe
              que 81 multiplications différentes de 2 × 2 à 10 × 10.
            </li>
          </Liste>
        </Bloc>
      </div>

      <div className="glass-card rounded-xl p-8 space-y-5">
        <h3 className="text-xl font-bold">Comment le projet est rangé</h3>
        <p className="text-sm text-muted-foreground">
          Un dossier par rôle. Pour changer une couleur, l&apos;agent ouvre <Code>style.css</Code> ; pour ajouter les
          additions, il commence par <Code>internal\calcul</Code>. Il lit moins de fichiers et risque moins de casser le reste. Le{" "}
          <Link href="/claude-code/tutorials/architecture-modulaire" className="text-sky-400 hover:underline">
            tutoriel sur l&apos;architecture modulaire
          </Link>{" "}
          explique cette méthode pour tout type d&apos;application.
        </p>
        <CodeBlock language="text" code={ARBORESCENCE} />

        <Bloc titre="Ce qui se passe au lancement">
          <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
            <li>
              Le programme démarre un petit serveur web, visible de votre ordinateur seulement (
              <Code>127.0.0.1</Code>).
            </li>
            <li>Il ouvre une fenêtre WebView2 qui affiche les pages de ce serveur.</li>
            <li>Vous fermez la fenêtre : tout s&apos;arrête.</li>
          </ol>
        </Bloc>

        <Bloc titre="Le fichier qui met les pages dans l'exe">
          <CodeBlock language="go" filename="web/web.go" code={WEB_GO} />
          <p className="text-sm text-muted-foreground">
            La ligne <Code>//go:embed</Code> ressemble à un commentaire, mais c&apos;est une instruction : elle copie
            ces fichiers dans le programme au moment de la compilation. Il faut donc reconstruire l&apos;exe après
            chaque modification d&apos;une page.
          </p>
        </Bloc>
      </div>

      <div className="glass-card rounded-xl p-6 space-y-4 border border-emerald-500/20">
        <div className="flex items-center gap-3">
          <Lightbulb className="w-6 h-6 text-emerald-400" />
          <h3 className="text-xl font-bold">Ensuite, améliorer en français</h3>
        </div>
        <p className="text-sm text-muted-foreground">
          Demandez une chose à la fois. Fermez l&apos;application avant que l&apos;agent reconstruise : Windows
          verrouille un exe en cours d&apos;utilisation.
        </p>
        <div className="grid md:grid-cols-2 gap-3">
          {ITERATIONS.map((p) => (
            <CodeBlock key={p} language="text" code={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
