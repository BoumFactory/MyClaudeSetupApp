import { PromptACopier } from '@/components/tutorials/creer-un-skill/PromptACopier'
import { Section } from './Section'
import { AFaire, B, C, Doc, Encadre, Liste, P, Sous } from './ui'

const PROMPT_DECOUVERTE = `Regarde comment ce dossier est organisé, sans rien modifier.
Dis-moi en dix lignes ce que tu y trouves : les niveaux, les types de documents, les formats de fichiers.
Signale ce qui te paraît mal rangé ou en double, sans y toucher.`

const REGLAGES = [
  ['Environment', 'environnement', 'L\'endroit où Claude travaille. Prenez « Local » : votre ordinateur.'],
  ['Project folder', 'dossier', 'Le dossier que Claude peut lire et modifier.'],
  ['Permission mode', 'mode de permission', 'Ce que Claude peut faire sans vous demander.'],
  ['Model', 'modèle', 'Le modèle de Claude. Choisissez-le au début et gardez-le (la section 5 explique pourquoi).'],
]

const MODES = [
  ['Manual', 'Claude demande avant chaque modification et chaque commande.', 'Vos premiers jours'],
  ['Accept edits', 'Claude modifie les fichiers seul, mais demande avant la plupart des autres commandes.', 'Quand vous avez pris confiance'],
  ['Plan', 'Claude lit, réfléchit et propose un plan. Il attend votre accord pour agir.', 'Une grosse tâche'],
  ['Auto', 'Claude avance sans demander. Un contrôle automatique vérifie les actions à risque.', 'Une tâche longue, dans un dossier sauvegardé'],
]

export function SectionOngletCode() {
  return (
    <Section id="cd-config">
      <P>
        L'application a plusieurs onglets. Pour préparer vos cours, un seul compte : <B>Code</B>, en haut de la barre
        latérale. Son nom est trompeur : il ne sert pas qu'à programmer. C'est l'onglet où Claude <B>travaille
        directement dans vos dossiers</B>. Il ouvre vos fichiers, les corrige, en crée d'autres et utilise vos skills.
      </P>
      <Encadre titre="Les noms des boutons">
        <P>
          Ce guide donne les noms anglais de la documentation. Votre application peut les afficher en français, et elle
          change souvent : si un bouton a bougé, la documentation officielle fait foi.
        </P>
      </Encadre>

      <Sous>Quatre réglages sous la zone de saisie</Sous>
      <dl className="grid gap-3 sm:grid-cols-2">
        {REGLAGES.map(([nom, traduction, role]) => (
          <div key={nom} className="rounded-lg border border-white/15 bg-white/5 p-4">
            <dt className="font-semibold text-white">{nom} <span className="font-normal text-gray-300">({traduction})</span></dt>
            <dd className="mt-1 text-gray-300">{role}</dd>
          </div>
        ))}
      </dl>
      <P>
        Si la zone de saisie est au milieu de la fenêtre, les menus portent d'autres noms : le premier sert à choisir le
        dossier, le second (<B>Runs on</B>) l'endroit où Claude travaille : choisissez <B>Local</B>. Si l'environnement
        s'affiche <em>au-dessus</em> de la zone de saisie, vous avez l'ancienne présentation : mettez l'application à
        jour, car les environnements enregistrés de la section 3 n'y existent pas.
      </P>

      <Sous>Choisir ce que Claude peut faire seul</Sous>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[32rem] text-left text-gray-300">
          <thead className="text-white">
            <tr className="border-b border-white/20">
              <th className="py-2 pr-4">Mode</th><th className="py-2 pr-4">Ce qui se passe</th><th className="py-2">Pour</th>
            </tr>
          </thead>
          <tbody>
            {MODES.map(([mode, effet, usage]) => (
              <tr key={mode} className="border-b border-white/10 align-top">
                <td className="py-2 pr-4 font-semibold text-white whitespace-nowrap">{mode}</td>
                <td className="py-2 pr-4">{effet}</td>
                <td className="py-2">{usage}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <P>
        Vous pouvez changer de mode en cours de route. Regardez-le avant d'envoyer votre premier message : l'application
        retient votre dernier choix pour chaque dossier.
      </P>

      <AFaire titre="une première visite, sans rien modifier">
        <Liste
          ordonnee
          items={[
            <>Cliquez sur l'onglet <B>Code</B>.</>,
            <>Dans le sélecteur d'environnement, prenez la première entrée du groupe <B>Local</B>.</>,
            <>À côté, choisissez <B>Open folder…</B> (ouvrir un dossier) et désignez le dossier d'un seul chapitre.</>,
            <>Mettez le mode sur <B>Manual</B>, choisissez votre modèle, puis envoyez cette demande.</>,
          ]}
        />
        <PromptACopier titre="Faire visiter le dossier" texte={PROMPT_DECOUVERTE} />
        <P>
          Pour donner un fichier précis, tapez <C>@</C> suivi de son nom, ou glissez-le dans la zone de saisie.
        </P>
      </AFaire>
      <Doc
        liens={[
          { page: 'desktop#start-a-session', titre: 'Démarrer une session' },
          { page: 'desktop#choose-a-permission-mode', titre: 'Les modes de permission' },
          { page: 'desktop#check-which-layout-you-have', titre: 'Quelle présentation avez-vous ?' },
        ]}
      />
    </Section>
  )
}
