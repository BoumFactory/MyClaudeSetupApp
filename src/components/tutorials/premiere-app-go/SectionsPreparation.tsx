import Link from "next/link"
import { AlertCircle } from "lucide-react"
import { CodeBlock } from "@/components/ui/code-block"
import { Bloc, Code, Liste, TitreEtape } from "./Elements"
import { CLAUDE_MD, PROMPT_INSTALLATION, PROMPT_PROJET } from "./textes"

export function SectionInstallation() {
  return (
    <section className="space-y-6">
      <TitreEtape numero={2} titre="Installer Go" />

      <div className="glass-card rounded-xl p-8 space-y-6">
        <Bloc titre="Ce que vous demandez" type="demande">
          <CodeBlock language="text" code={PROMPT_INSTALLATION} />
        </Bloc>

        <Bloc titre="Ce que l'agent fait" type="agent">
          <Liste>
            <li>
              Il installe Go avec winget, l&apos;outil d&apos;installation de Windows. Le téléchargement pèse environ
              66 Mo.
            </li>
            <li>
              Il vérifie WebView2, le moteur web de Microsoft qui affichera votre application. Il est déjà présent
              sous Windows 11.
            </li>
            <li>
              Il vérifie Git, qui garde l&apos;historique de vos versions (
              <Link href="/claude-code/tutorials/git-install" className="text-sky-400 hover:underline">
                tutoriel Git
              </Link>
              ).
            </li>
          </Liste>
          <p className="text-sm text-muted-foreground">
            Pour cet exemple, il n&apos;y a besoin ni de Node.js, ni des outils C++ de Microsoft.
          </p>
        </Bloc>

        <div className="p-4 rounded-lg bg-amber-950/30 border border-amber-800 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-muted-foreground">
            <strong className="text-amber-300">Restez devant l&apos;écran.</strong> Windows peut demander votre
            autorisation : c&apos;est à vous de cliquer sur Oui. Ensuite, quittez complètement Claude Desktop et
            rouvrez-le, sinon l&apos;agent risque de ne pas trouver Go.
          </p>
        </div>

        <Bloc titre="Comment vérifier" type="verification">
          <p className="text-sm text-muted-foreground">
            Demandez « Quelle version de Go est installée ? », ou tapez dans un nouveau terminal :
          </p>
          <CodeBlock language="powershell" code="go version" />
          <p className="text-sm text-muted-foreground">
            Un numéro de version doit s&apos;afficher, par exemple <Code>go1.27.5 windows/amd64</Code>.
          </p>
        </Bloc>
      </div>

      <div className="glass-card rounded-xl p-6 space-y-2 border-l-4 border-slate-400">
        <h3 className="font-semibold text-gray-200">Sur macOS ou Linux</h3>
        <p className="text-sm text-muted-foreground">
          Go fonctionne aussi, mais le paquet qui ouvre la fenêtre dans ce tutoriel est réservé à Windows. Demandez à
          l&apos;agent d&apos;ouvrir l&apos;application dans votre navigateur : le reste du projet ne change pas.
        </p>
      </div>
    </section>
  )
}

export function SectionProjet() {
  return (
    <section className="space-y-6">
      <TitreEtape numero={3} titre="Préparer le projet et ses règles" />

      <div className="glass-card rounded-xl p-8 space-y-6">
        <p className="text-muted-foreground">
          Créez un dossier vide, par exemple <Code>D:\Applications\calcul-mental</Code>, sans accents ni espaces.
          Dans l&apos;onglet Code de Claude Desktop, ouvrez une nouvelle session dans ce dossier.
        </p>

        <Bloc titre="Ce que vous demandez" type="demande">
          <CodeBlock language="text" code={PROMPT_PROJET} />
        </Bloc>

        <Bloc titre="Ce que l'agent fait" type="agent">
          <Liste>
            <li>
              Il crée <Code>go.mod</Code>, la carte d&apos;identité du projet : son nom, la version de Go et les
              paquets utilisés.
            </li>
            <li>
              Il écrit le <Code>CLAUDE.md</Code>. Claude Code le lit à chaque session dans ce dossier : vous
              n&apos;avez plus à répéter vos règles.
            </li>
          </Liste>
        </Bloc>

        <Bloc titre="Le CLAUDE.md attendu (exemple)">
          <CodeBlock language="markdown" filename="CLAUDE.md" code={CLAUDE_MD} />
        </Bloc>

        <Bloc titre="Comment vérifier" type="verification">
          <p className="text-sm text-muted-foreground">
            Ouvrez le <Code>CLAUDE.md</Code> et relisez-le. Une règle ne vous convient pas ? Demandez à l&apos;agent
            de la changer maintenant, avant d&apos;écrire le code.
          </p>
        </Bloc>
      </div>
    </section>
  )
}
