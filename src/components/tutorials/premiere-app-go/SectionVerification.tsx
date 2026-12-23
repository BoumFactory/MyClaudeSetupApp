import { CodeBlock } from "@/components/ui/code-block"
import { Bloc, Code, Liste, TitreEtape } from "./Elements"
import { PROMPT_VERIFICATION } from "./textes"

const OUTILS = [
  {
    commande: "go vet ./...",
    role: "Relit le code et signale des constructions suspectes.",
    limite: "Ne voit ni toutes les erreurs ignorées, ni tous les pointeurs vides.",
  },
  {
    commande: "go test ./...",
    role: "Lance les tests : ici, chaque réponse est recalculée et les réglages impossibles sont essayés.",
    limite: "Ne vérifie que ce que les tests prévoient.",
  },
  {
    commande: "go test -race ./...",
    role: "Repère deux tâches qui touchent la même donnée en même temps, dont au moins une pour la modifier.",
    limite: "Ne voit que le code exécuté par les tests. Demande un compilateur C.",
  },
]

export function SectionVerification() {
  return (
    <section className="space-y-6">
      <TitreEtape numero={5} titre="Tester et vérifier" />

      <div className="glass-card rounded-xl p-8 space-y-6">
        <p className="text-muted-foreground">
          Une application qui compile n&apos;est pas forcément juste. Go fournit des outils pour combler une partie de
          l&apos;écart avec Rust.
        </p>

        <div className="overflow-x-auto rounded-lg border border-white/10">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-left">
                <th className="p-3 text-sky-300">Commande</th>
                <th className="p-3 text-sky-300">Ce qu&apos;elle fait</th>
                <th className="p-3 text-sky-300">Sa limite</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {OUTILS.map((o) => (
                <tr key={o.commande} className="border-b border-white/5 last:border-0 align-top">
                  <td className="p-3 whitespace-nowrap">
                    <Code>{o.commande}</Code>
                  </td>
                  <td className="p-3">{o.role}</td>
                  <td className="p-3">{o.limite}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Bloc titre="Ce que vous demandez" type="demande">
          <CodeBlock language="text" code={PROMPT_VERIFICATION} />
        </Bloc>

        <Bloc titre="Comment vérifier" type="verification">
          <p className="text-sm text-muted-foreground">
            Chaque dossier qui contient des tests affiche <Code>ok</Code>. La mention <Code>[no test files]</Code>{" "}
            n&apos;est pas une erreur : ce dossier n&apos;a simplement pas de test.
          </p>
        </Bloc>
      </div>

      <div className="glass-card rounded-xl p-6 space-y-3 border-l-4 border-slate-400">
        <h3 className="font-semibold text-gray-200">L&apos;option -race sous Windows</h3>
        <Liste>
          <li>
            Elle demande un Windows 64 bits classique (<Code>amd64</Code>) et un compilateur C récent, avec
            mingw-w64 version 8 ou plus. Go ne le fournit pas.
          </li>
          <li>Pour une petite application comme celle-ci, vous pouvez vous en passer au début.</li>
          <li>
            Elle devient utile si votre application garde des données en mémoire et reçoit plusieurs demandes à la
            fois, par exemple depuis plusieurs tablettes.
          </li>
          <li>Elle ralentit le programme : on la réserve aux tests, jamais à l&apos;exe partagé.</li>
        </Liste>
      </div>
    </section>
  )
}
