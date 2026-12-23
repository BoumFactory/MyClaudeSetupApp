import { ShieldAlert } from "lucide-react"
import { CodeBlock } from "@/components/ui/code-block"
import { Bloc, Code, Liste, TitreEtape } from "./Elements"
import { CONSTRUIRE_PS1, PROMPT_EXE } from "./textes"

export function SectionPartage() {
  return (
    <section className="space-y-6">
      <TitreEtape numero={6} titre="Produire l'exe et le partager" />

      <div className="glass-card rounded-xl p-8 space-y-6">
        <Bloc titre="Ce que vous demandez" type="demande">
          <CodeBlock language="text" code={PROMPT_EXE} />
        </Bloc>

        <Bloc titre="Le script de construction (exemple)">
          <CodeBlock language="powershell" filename="construire.ps1" code={CONSTRUIRE_PS1} />
          <Liste>
            <li>Il s&apos;arrête à la première vérification qui échoue : pas d&apos;exe neuf si un test est faux.</li>
            <li>
              <Code>-H=windowsgui</Code> évite la fenêtre noire du terminal au lancement.
            </li>
            <li>
              <Code>-s -w</Code> retire des informations de débogage pour alléger le fichier.
            </li>
            <li>
              <Code>-trimpath</Code> retire du programme les chemins de vos dossiers personnels.
            </li>
          </Liste>
          <p className="text-sm text-muted-foreground">
            Si Windows refuse d&apos;exécuter le script, l&apos;agent peut le lancer avec{" "}
            <Code>powershell -ExecutionPolicy Bypass -File construire.ps1</Code>. Cette autorisation ne vaut que pour
            ce lancement.
          </p>
        </Bloc>

        <Bloc titre="Comment vérifier" type="verification">
          <p className="text-sm text-muted-foreground">
            Copiez l&apos;exe seul dans un autre dossier, ou sur une clé USB, puis lancez-le. Il doit fonctionner
            sans le reste du projet. L&apos;ordinateur du collègue doit avoir WebView2, présent sous Windows 11.
          </p>
        </Bloc>
      </div>

      <div className="glass-card rounded-xl p-6 space-y-3 border-l-4 border-red-400">
        <div className="flex items-center gap-3">
          <ShieldAlert className="w-5 h-5 text-red-400" />
          <h3 className="font-semibold text-red-300">Les avertissements de Windows</h3>
        </div>
        <Liste>
          <li>
            <strong className="text-foreground">SmartScreen.</strong> Votre exe n&apos;est pas signé. S&apos;il a été
            téléchargé, Windows peut afficher « Windows a protégé votre ordinateur ». Le collègue clique sur{" "}
            <strong className="text-foreground">Informations complémentaires</strong>, puis{" "}
            <strong className="text-foreground">Exécuter quand même</strong>, s&apos;il sait d&apos;où vient le
            fichier.
          </li>
          <li>
            <strong className="text-foreground">Contrôle intelligent des applications.</strong> S&apos;il est activé
            sous Windows 11, il peut bloquer une application non signée, sans exception au cas par cas.
          </li>
          <li>
            <strong className="text-foreground">Antivirus.</strong> La documentation de Go signale que des antivirus
            prennent parfois, à tort, un programme Go pour un virus. Ne désactivez pas votre protection : signalez
            l&apos;erreur à l&apos;éditeur de l&apos;antivirus.
          </li>
          <li>
            <strong className="text-foreground">Ordinateurs de l&apos;établissement.</strong> Un programme inconnu peut
            y être interdit. Voyez avec le référent numérique, ne contournez pas le blocage.
          </li>
        </Liste>
      </div>

      <div className="glass-card rounded-xl p-6 space-y-2 border-l-4 border-sky-400">
        <h3 className="font-semibold text-sky-300">Pour supprimer l&apos;application</h3>
        <p className="text-sm text-muted-foreground">
          Supprimez l&apos;exe. WebView2 laisse aussi un dossier de travail,{" "}
          <Code>%APPDATA%\calcul-mental.exe</Code>, que vous pouvez effacer une fois l&apos;application fermée.
        </p>
      </div>
    </section>
  )
}
