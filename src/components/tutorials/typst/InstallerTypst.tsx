import { Download, MonitorDown } from 'lucide-react'
import { AFaire, B, C, Encadre, Liste, Lien, P, Sous } from '@/components/tutorials/claude-desktop/ui'
import { CodeBlock } from '@/components/ui/code-block'

// Version et poids relevés sur la page des versions de Typst le 24/12/2026.
const VERSION = '0.15.1'
const PAGE_VERSIONS = 'https://github.com/typst/typst/releases/latest'

const CHIFFRES = [
  { valeur: '22,5 Mo', texte: 'à télécharger, dans un fichier .zip' },
  { valeur: '52 Mo', texte: 'une fois décompressé, en un seul fichier : typst.exe' },
  { valeur: '0', texte: 'autre logiciel à installer, ni droits d’administrateur' },
]

const BESOINS: { usage: string; reponse: string; oui?: boolean }[] = [
  { usage: 'Suivre la formation de cette page', reponse: 'Non, tout se passe dans le navigateur.' },
  { usage: 'Écrire avec l’application Écriture Typst', reponse: 'Non, elle contient déjà le compilateur.' },
  { usage: 'Compiler ses questions dans QF-Studio', reponse: 'Non depuis la version 0.1.9 : Typst est livré avec. Il reste à le choisir dans les paramètres (voir plus bas).' },
  { usage: 'Faire compiler ses documents par Claude ou Codex', reponse: 'Oui, l’agent lance la commande typst.', oui: true },
  { usage: 'Compiler ses fichiers .typ soi-même, dans un terminal', reponse: 'Oui.', oui: true },
]

/** Section « Typst sur votre ordinateur » de la page du tutoriel Typst. */
export function InstallerTypst() {
  return (
    <section id="installer-typst" className="scroll-mt-24 space-y-6">
      <div>
        <h2 className="flex items-center gap-3 text-2xl font-bold text-white">
          <MonitorDown className="h-6 w-6 shrink-0 text-emerald-300" />
          Typst sur votre ordinateur
        </h2>
      </div>

      <P>
        Typst tient dans <B>un seul programme</B>, <C>typst.exe</C>. Vous lui donnez un fichier texte <C>.typ</C>, il
        rend un PDF. Il n&apos;a pas de fenêtre : un double-clic dessus ne montre rien d&apos;utile. On l&apos;appelle
        depuis un terminal, ou bien une autre application l&apos;appelle pour vous.
      </P>

      <div className="grid gap-4 sm:grid-cols-3">
        {CHIFFRES.map(({ valeur, texte }) => (
          <div key={valeur} className="rounded-xl border border-white/15 bg-slate-950/40 p-5">
            <p className="text-3xl font-bold text-emerald-300">{valeur}</p>
            <p className="mt-1 text-gray-300">{texte}</p>
          </div>
        ))}
      </div>
      <P>
        Une installation complète de LaTeX occupe, elle, plusieurs gigaoctets. Typst est gratuit et son code est ouvert.
      </P>

      <Sous>En avez-vous besoin ?</Sous>
      <div className="overflow-x-auto rounded-xl border border-white/15">
        <table className="w-full text-left text-gray-300">
          <thead className="bg-white/5 text-white">
            <tr>
              <th scope="col" className="p-3 font-semibold">Ce que vous voulez faire</th>
              <th scope="col" className="p-3 font-semibold">Faut-il installer Typst ?</th>
            </tr>
          </thead>
          <tbody>
            {BESOINS.map(({ usage, reponse, oui }) => (
              <tr key={usage} className="border-t border-white/10 align-top">
                <td className="p-3">{usage}</td>
                <td className={oui ? 'p-3 font-semibold text-emerald-200' : 'p-3'}>{reponse}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Sous>Le télécharger et l&apos;installer</Sous>
      <AFaire titre="installer Typst sous Windows">
        <P>
          Ouvrez le menu Démarrer, tapez <C>PowerShell</C>, ouvrez-le, puis collez cette ligne et validez avec Entrée :
        </P>
        <CodeBlock language="powershell" code="winget install --id Typst.Typst" />
        <P>
          <B>Fermez puis rouvrez PowerShell</B>, et vérifiez que Typst répond :
        </P>
        <CodeBlock language="powershell" code="typst --version" />
        <P>
          Vous devez lire <C>typst {VERSION}</C>, ou une version plus récente. Sur Mac, la commande
          est <C>brew install typst</C>.
        </P>
      </AFaire>

      <P>
        <B>Si <C>winget</C> est bloqué</B>, ce qui arrive sur un poste d&apos;établissement, faites-le à la main :
      </P>
      <Liste
        ordonnee
        items={[
          <>Ouvrez la <Lien href={PAGE_VERSIONS}>page des versions de Typst</Lien> et descendez jusqu&apos;à « Assets ».</>,
          <>Téléchargez <C>typst-x86_64-pc-windows-msvc.zip</C>, le fichier pour un PC Windows courant.</>,
          <>Faites un clic droit sur le .zip, puis « Extraire tout ».</>,
          <>Rangez <C>typst.exe</C> dans un dossier qui ne bougera plus, par exemple <C>C:\typst</C>.</>,
          <>Dans un terminal, appelez-le par son adresse complète : <C>C:\typst\typst.exe --version</C>.</>,
        ]}
      />
      <a
        href={PAGE_VERSIONS}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 font-medium text-white transition-colors hover:bg-emerald-600"
      >
        <Download className="h-4 w-4" />
        Page de téléchargement de Typst
      </a>

      <Sous>L&apos;utiliser</Sous>
      <P>
        Créez un fichier <C>essai.typ</C> avec le Bloc-notes et collez-y ceci :
      </P>
      <CodeBlock language="typst" code={'= Mon premier document\n\nRésoudre $3x + 5 = 11$.\n\n$ x = (11 - 5) / 3 = 2 $'} />
      <P>
        Dans l&apos;Explorateur, ouvrez le dossier du fichier, faites un clic droit dans le vide et choisissez « Ouvrir
        dans le terminal ». Deux commandes suffisent :
      </P>
      <Liste
        items={[
          <><C>typst compile essai.typ</C> fabrique <C>essai.pdf</C> à côté du fichier.</>,
          <><C>typst watch essai.typ</C> refait le PDF à chaque enregistrement. <C>Ctrl + C</C> l&apos;arrête.</>,
        ]}
      />
      <P>
        Pour écrire avec la suite farfadet, ajoutez-la depuis la{' '}
        <Lien href="/claude-code/download-typst-packages">page des packages Typst</Lien>.
      </P>

      <div id="typst-qf-studio" className="scroll-mt-24">
        <Sous>Le régler dans QF-Studio</Sous>
      </div>
      <P>
        QF-Studio démarre avec le moteur LaTeX. Depuis la version 0.1.9, Typst {VERSION} est livré avec
        l&apos;application : <B>rien à télécharger, mais il faut le choisir</B>.
      </P>
      <AFaire titre="passer QF-Studio en Typst">
        <Liste
          ordonnee
          items={[
            <>Dans QF-Studio, ouvrez <B>Paramètres</B>, puis <B>Compilation</B>.</>,
            <>Sous « Moteur de composition », cochez <B>Typst</B>.</>,
            <>Laissez le champ « Chemin vers Typst » <B>vide</B> : l&apos;application prend le Typst livré avec elle.</>,
            <>Cliquez sur <B>Tester</B>. Le message « Typst détecté » donne la version et l&apos;origine du programme.</>,
          ]}
        />
      </AFaire>
      <Encadre titre="Si le test répond « Typst introuvable »" attention>
        <Liste
          items={[
            <>
              Vérifiez votre version : le moteur Typst n&apos;existe pas dans la 0.1.7. Installez la dernière depuis
              la <Lien href="/claude-code/applications/logiciels/qf-studio">page de QF-Studio</Lien>.
            </>,
            <>
              Sinon, installez Typst comme expliqué plus haut, puis indiquez son adresse dans « Chemin vers Typst », par
              exemple <C>C:\typst\typst.exe</C>.
            </>,
            <>
              Installé avec <C>winget</C> ? Cette commande affiche son adresse : <C>(Get-Command typst).Source</C>.
            </>,
          ]}
        />
      </Encadre>
      <P>
        En Typst, QF-Studio ne montre que les questions qui ont une version Typst, et une série garde le moteur avec
        lequel elle a été créée. Vos séries LaTeX continuent donc de se compiler en LaTeX.
      </P>
    </section>
  )
}
