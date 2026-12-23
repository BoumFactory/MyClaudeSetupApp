import { PromptACopier } from '@/components/tutorials/creer-un-skill/PromptACopier'
import { Capture } from './Capture'
import { Section } from './Section'
import { AFaire, B, C, Doc, Encadre, Liste, P, Sous } from './ui'

const PROMPT_DECOUVERTE = `Regarde comment ce dossier est organisé, sans rien modifier.
Dis-moi en dix lignes ce que tu y trouves : les niveaux, les types de documents, les formats de fichiers.
Signale ce qui te paraît mal rangé ou en double, sans y toucher.`

const REGLAGES = [
  ['Environnement', 'Environment', 'L\'endroit où Claude travaille. Prenez « Local » : votre ordinateur.'],
  ['Dossier', 'Project folder', 'Le dossier que Claude peut lire et modifier.'],
  ['Mode d\'autorisation', 'Permission mode', 'Ce que Claude peut faire sans vous demander.'],
  ['Modèle', 'Model', 'Le modèle de Claude. Choisissez-le au début et gardez-le (la section 5 explique pourquoi).'],
]

const PROMPT_ESSAI = `Choisis une fiche de ce dossier et corrige seulement ses fautes d'orthographe et de frappe.
Ne change ni les énoncés, ni les nombres, ni la mise en page.`

const MODES = [
  ['Manuel', 'Claude demande avant chaque modification et chaque commande.', 'Votre toute première tâche, pour comprendre'],
  ['Accepter les modifications', 'Claude modifie les fichiers seul, mais demande avant la plupart des autres commandes.', 'Une étape intermédiaire, si vous hésitez'],
  ['Plan', 'Claude lit, réfléchit et propose un plan. Il attend votre accord pour agir.', 'Une grosse tâche'],
  ['Auto', 'Claude avance sans demander. Un contrôle automatique vérifie les actions à risque.', 'Tous les jours, dès que vous avez compris'],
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
          Ce guide donne les noms français de l'application, relevés en décembre 2026. Quand c'est utile, le nom anglais
          de la documentation suit entre parenthèses. L'application change souvent : si un bouton a bougé, la
          documentation officielle fait foi.
        </P>
      </Encadre>

      <Sous>Quatre réglages sous la zone de saisie</Sous>
      <Capture
        nom="claude/accueil"
        alt="Fenêtre de Claude Desktop : l'onglet Code en haut de la barre latérale, et sous la zone de saisie l'environnement, le dossier, le mode d'autorisation et le modèle."
        reperes={[
          'L\'onglet Code',
          'L\'environnement : « Local », c\'est votre ordinateur',
          'Le dossier de travail',
          'Le mode d\'autorisation',
          'Le modèle',
        ]}
      />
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
        dossier, le second (<B>S'exécute sur</B>) l'endroit où Claude travaille : choisissez <B>Local</B>. Si l'environnement
        s'affiche <em>au-dessus</em> de la zone de saisie, vous avez l'ancienne présentation : mettez l'application à
        jour, car les environnements enregistrés de la section 3 n'y existent pas.
      </P>

      <Sous>Choisir ce que Claude peut faire seul</Sous>
      <Capture
        nom="claude/modes"
        alt="Le menu des modes d'autorisation est ouvert : Manuel, Accepter les modifications, Plan et Auto."
        reperes={['Cliquez sur le mode actuel pour ouvrir le menu', '« Manuel » pour la première tâche, puis « Auto », tout en bas']}
      />
      <P>
        <B>Commencez en Manuel, puis passez vite en Auto.</B> Le mode Manuel sert à comprendre : vous voyez chaque action
        avant qu'elle ait lieu. Une seule petite tâche suffit. Ensuite, valider chaque ligne vous ralentit sans rien vous
        apprendre.
      </P>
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

      <P>En mode Manuel, voici ce que vous verrez avant chaque modification :</P>
      <Capture
        nom="claude/approbation"
        alt="Claude demande l'autorisation de modifier un fichier. L'ancienne ligne est en rouge, la nouvelle en vert, avec les boutons Refuser et Autoriser une fois."
        reperes={['L\'ancien texte en rouge, le nouveau en vert', 'Accepter cette modification', 'La refuser, puis expliquer ce que vous vouliez']}
      />

      <AFaire titre="une tâche en Manuel, puis le mode Auto">
        <Liste
          ordonnee
          items={[
            <>Cliquez sur l'onglet <B>Code</B>.</>,
            <>Dans le sélecteur d'environnement, prenez la première entrée du groupe <B>Local</B>.</>,
            <>À côté, choisissez <B>Ouvrir un dossier</B> et désignez le dossier d'un seul chapitre.</>,
            <>Mettez le mode sur <B>Manuel</B>, choisissez votre modèle, puis envoyez cette demande.</>,
          ]}
        />
        <PromptACopier titre="Faire visiter le dossier" texte={PROMPT_DECOUVERTE} />
        <P>
          Demandez ensuite une petite correction. Lisez chaque demande d'autorisation avant d'accepter : c'est tout
          l'intérêt de cet essai.
        </P>
        <PromptACopier titre="Une première modification" texte={PROMPT_ESSAI} />
        <P>
          Vous avez compris le principe ? Ouvrez le menu des modes et choisissez <B>Auto</B>. Ce sera votre réglage de tous
          les jours.
        </P>
        <P>
          Pour donner un fichier précis, tapez <C>@</C> suivi de son nom, ou glissez-le dans la zone de saisie.
        </P>
      </AFaire>
      <Encadre titre="Avant de laisser Claude en Auto" attention>
        <P>
          Ayez une <B>sauvegarde à jour</B> de vos cours, et protégez les dossiers que Claude ne doit pas lire : la section 3
          montre comment faire. Le contrôle automatique arrête les actions risquées, mais il peut se tromper.
        </P>
      </Encadre>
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
