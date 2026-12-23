import Link from "next/link"
import { Feather, Gauge, Package } from "lucide-react"
import { Code, Liste, TitreEtape } from "./Elements"

const ATOUTS = [
  {
    icone: Feather,
    titre: "Peu de choses à installer",
    texte:
      "Un seul outil suffit : Go. Il occupe de l'ordre de 240 Mo une fois installé. Le compilateur, les tests et la gestion des dépendances sont dedans.",
  },
  {
    icone: Gauge,
    titre: "Rapide",
    texte:
      "Go produit un vrai programme pour Windows. L'agent reconstruit l'application en quelques secondes : les allers-retours sont courts.",
  },
  {
    icone: Package,
    titre: "Facile à partager",
    texte:
      "Le programme et ses pages tiennent dans un seul fichier exe. Vos collègues n'ont pas besoin d'installer Go.",
  },
]

const COMPARAISON = [
  {
    critere: "Place prise par les outils",
    go: "De l'ordre de 240 Mo, puis une centaine de Mo de cache après la première application.",
    tauri: "Plusieurs gigaoctets : Rust (de 1,4 à 2,3 gigaoctets par version chez l'auteur) et les outils C++ de Microsoft.",
  },
  {
    critere: "Première compilation",
    go: "De l'ordre d'une minute pour l'exemple de ce tutoriel, puis quelques secondes.",
    tauri: "Plusieurs minutes, puis bien plus court.",
  },
  {
    critere: "Fichier à partager",
    go: "Un exe unique, de l'ordre de 7 Mo pour l'exemple. Rien à installer.",
    tauri: "Un installeur, souvent plus petit, avec raccourci et désinstallation.",
  },
  {
    critere: "Erreurs trouvées avant le lancement",
    go: "Les erreurs de type, entre autres. Le reste dépend des tests et des relectures.",
    tauri: "Davantage : le compilateur Rust est nettement plus exigeant.",
  },
  {
    critere: "Interface",
    go: "Des pages web simples, dans une fenêtre fournie par un petit paquet indépendant.",
    tauri: "React et un cadre complet : fenêtres, menus, mises à jour, installeur.",
  },
  {
    critere: "À choisir pour",
    go: "Un outil de classe léger, un petit serveur local, un utilitaire à copier sur une clé USB.",
    tauri: "Une application plus riche, à installer et à faire évoluer longtemps.",
  },
]

export function SectionPourquoi() {
  return (
    <section className="space-y-6">
      <TitreEtape numero={1} titre="Pourquoi Go ?" />

      <div className="grid md:grid-cols-3 gap-4">
        {ATOUTS.map(({ icone: Icone, titre, texte }) => (
          <div key={titre} className="glass-card rounded-xl p-5 space-y-2 border border-sky-500/20">
            <Icone className="w-6 h-6 text-sky-400" />
            <h3 className="font-semibold text-sky-300">{titre}</h3>
            <p className="text-sm text-muted-foreground">{texte}</p>
          </div>
        ))}
      </div>

      <div className="glass-card rounded-xl p-6 space-y-3">
        <h3 className="text-xl font-bold">Go ou Tauri ?</h3>
        <p className="text-sm text-muted-foreground">
          Les deux donnent de vraies applications de bureau, qui fonctionnent sans connexion. Le{" "}
          <Link href="/claude-code/tutorials/premiere-app-tauri" className="text-sky-400 hover:underline">
            tutoriel React + Tauri
          </Link>{" "}
          présente l&apos;autre voie.
        </p>
        <div className="overflow-x-auto rounded-lg border border-white/10">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-left">
                <th className="p-3 text-gray-300">Critère</th>
                <th className="p-3 text-sky-300">Go</th>
                <th className="p-3 text-amber-300">Tauri (Rust)</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {COMPARAISON.map((l) => (
                <tr key={l.critere} className="border-b border-white/5 last:border-0 align-top">
                  <td className="p-3 font-semibold text-gray-300">{l.critere}</td>
                  <td className="p-3">{l.go}</td>
                  <td className="p-3">{l.tauri}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-muted-foreground">
          Tailles des outils et chiffres de l&apos;exemple mesurés en décembre 2026 sur l&apos;ordinateur de l&apos;auteur, avec Go 1.27.5. Les
          vôtres seront un peu différentes.
        </p>
      </div>

      <div className="glass-card rounded-xl p-6 space-y-3 border-l-4 border-amber-400">
        <h3 className="font-semibold text-amber-300">L&apos;avis de l&apos;auteur : un peu moins sûr que Rust, mais très efficace</h3>
        <p className="text-sm text-muted-foreground">
          Le compilateur Go refuse déjà beaucoup d&apos;erreurs : un texte à la place d&apos;un nombre, une variable
          locale jamais utilisée. Mais il laisse passer des oublis que Rust signale plus tôt :
        </p>
        <Liste>
          <li>
            <strong className="text-foreground">Une valeur absente.</strong> Un pointeur vide (<Code>nil</Code>)
            compile sans problème, puis provoque une erreur pendant l&apos;utilisation. En Rust, le cas « rien »
            doit être prévu dans le code.
          </li>
          <li>
            <strong className="text-foreground">Une erreur ignorée.</strong> Un fichier introuvable peut passer
            inaperçu si le code ne regarde pas l&apos;erreur renvoyée. Rust affiche un avertissement dans la plupart
            des cas.
          </li>
          <li>
            <strong className="text-foreground">Deux tâches sur la même donnée.</strong> Si elles la modifient en même
            temps, le résultat devient imprévisible. Le Rust courant (sans <Code>unsafe</Code>) refuse de compiler ce
            code.
          </li>
        </Liste>
        <p className="text-sm text-muted-foreground">
          La parade : des règles écrites dans le <Code>CLAUDE.md</Code>, des tests et les outils de vérification de
          Go. C&apos;est l&apos;objet des étapes 3 et 5.
        </p>
      </div>
    </section>
  )
}
