import { AppWindow, FolderOpen, GraduationCap } from 'lucide-react'
import { CodeBlock } from '@/components/ui/code-block'
import { PromptACopier } from '@/components/tutorials/creer-un-skill/PromptACopier'
import { Capture } from './Capture'
import { SchemaEtapes } from './Schemas'
import { Section } from './Section'
import { AFaire, B, C, Doc, Encadre, Liste, P, Sous } from './ui'

const INSTRUCTIONS_COURS = `# Mes cours de mathématiques

- Un dossier par niveau, puis un dossier par chapitre.
- Les textes destinés aux élèves sont en français, avec tous les accents.
- Ne supprime et ne renomme aucun fichier sans me demander.
- Une évaluation est toujours accompagnée de son corrigé.`

const PROMPT_EXCLURE = `Dans ce dossier, tu ne dois jamais lire ni modifier : [Administratif, Notes, Listes de classe].
Mets en place une protection, dans le dossier .claude de ce projet :
1. des règles "deny" de type Read dans .claude/settings.json, pour chacun de ces dossiers ;
2. un hook PreToolUse qui bloque aussi les commandes et les scripts qui citent ces dossiers.
Garde les réglages déjà présents. N'ouvre aucun fichier de ces dossiers, même pour vérifier.
Teste ensuite la protection sur un dossier factice que tu crées puis supprimes, et explique-moi en cinq lignes ce qui est bloqué et ce qui ne l'est pas.`

const REGLES_EXCLUSION = `{
  "permissions": {
    "deny": [
      "Read(./Administratif/**)",
      "Read(./Notes/**)"
    ]
  }
}`

const EXEMPLES = [
  {
    nom: 'Cours',
    icone: GraduationCap,
    but: 'Préparer, corriger et ranger tout ce que vous donnez aux élèves.',
    dossier: 'Mes cours',
    contenu: ['Sixième', 'Quatrième', 'Seconde', '.claude (vos skills)'],
    taches: 'une évaluation, un diaporama, la relecture d\'un chapitre',
  },
  {
    nom: 'Applications professionnelles',
    icone: AppWindow,
    but: 'Développer des logiciels : tirage au sort, minuteur, exerciseur…',
    dossier: 'Applications',
    contenu: ['tirage-au-sort', 'minuteur-de-classe', '.claude (d\'autres skills)'],
    taches: 'une nouvelle application, un bug, un bouton à ajouter',
  },
]

export function SectionEnvironnements() {
  return (
    <Section id="cd-environnements">
      <P>
        Un <B>environnement enregistré</B> retient deux choses : l'endroit où Claude travaille et les dossiers auxquels il
        est relié. Vous le créez une fois. Ensuite, un clic suffit pour commencer au bon endroit.
      </P>
      <P>
        La règle : <B>un environnement par type de travail</B>. Pas un par classe ni un par chapitre. Deux suffisent
        largement pour débuter.
      </P>

      <div className="grid gap-4 md:grid-cols-2">
        {EXEMPLES.map(({ nom, icone: Icone, but, dossier, contenu, taches }) => (
          <div key={nom} className="rounded-xl border border-emerald-500/40 bg-slate-950/40 p-5 space-y-3">
            <p className="flex items-center gap-2 text-lg font-semibold text-white">
              <Icone className="w-5 h-5 shrink-0 text-emerald-300" /> {nom}
            </p>
            <p className="text-gray-300">{but}</p>
            <div className="rounded-lg border border-white/15 bg-white/5 p-3">
              <p className="flex items-center gap-2 font-medium text-white">
                <FolderOpen className="w-4 h-4 text-amber-300" /> {dossier}
              </p>
              <ul className="ml-2 mt-2 space-y-1 border-l border-white/20 pl-4 text-sm text-gray-300">
                {contenu.map((c) => <li key={c}>{c}</li>)}
              </ul>
            </div>
            <p className="text-sm text-gray-300"><B>Vos discussions :</B> {taches}.</p>
          </div>
        ))}
      </div>
      <P>
        Pourquoi séparer ? Les consignes ne sont pas les mêmes. Quand Claude rédige un cours, il n'a pas à lire les règles
        de vos logiciels. Et il ne risque pas de ranger un exercice au milieu d'une application.
      </P>

      <Encadre titre="Avant de relier tous vos cours" attention>
        <Liste
          items={[
            <><B>Pas de données d'élèves.</B> Ce que Claude lit est envoyé à Anthropic. Sortez de ce dossier les notes, les copies nominatives, les listes de classe et les courriers aux familles.</>,
            <><B>Une sauvegarde à jour</B>, sur un disque externe ou un espace en ligne. Claude peut modifier ces fichiers.</>,
          ]}
        />
      </Encadre>

      <AFaire titre="créer l'environnement de vos cours">
        <Capture
          nom="claude/environnements"
          alt="Le sélecteur d'environnement est ouvert. Il liste Local, Cours et Applications professionnelles, puis Nouvel environnement tout en bas."
          reperes={['Ouvrez le sélecteur d\'environnement', 'Choisissez « Nouvel environnement »']}
        />
        <Capture
          nom="claude/nouvel-environnement"
          alt="La fenêtre Nouvel environnement : le lieu d'exécution, la liste des dossiers et le bouton Créer l'environnement."
          reperes={['Sur votre ordinateur', 'Le dossier qui contient tous vos cours', 'Validez']}
        />
        <Liste
          ordonnee
          items={[
            <>Ouvrez le sélecteur d'environnement, sous la zone de saisie. En bas du menu, choisissez <B>Nouvel environnement</B> (New environment).</>,
            <>Dans <B>S'exécute sur</B> (Runs on), prenez <B>Votre ordinateur</B>. Si vous voyez des onglets, prenez <B>Local</B>.</>,
            <>Sous <B>Dossiers</B> (Folders), ajoutez le dossier qui contient <B>tous vos cours</B> : le dossier principal, pas celui d'une classe.</>,
            <>Validez avec <B>Créer l'environnement</B> ou <B>Ajouter un environnement</B>.</>,
            <>Choisissez ce nouvel environnement dans le sélecteur : votre prochaine discussion s'y ouvrira.</>,
          ]}
        />
        <P>
          Zone de saisie au milieu de la fenêtre ? Ouvrez le premier menu, puis <B>Environnements</B> et <B>Nouvel
          environnement</B>. Ce sous-menu n'apparaît qu'après une première discussion dans un dossier.
        </P>
        <P>
          Recommencez pour <B>Applications professionnelles</B>, avec un dossier <C>Applications</C> placé ailleurs que
          dans vos cours. Vous pouvez attendre d'en avoir besoin.
        </P>
      </AFaire>

      <Sous>Cacher certains dossiers à Claude</Sous>
      <P>
        Relier un dossier donne accès à <B>tout</B> ce qu'il contient. Or Claude n'a pas à lire vos papiers administratifs,
        vos notes ou de vieilles archives. Faites-le <B>dès la création de l'environnement</B>, avant votre première vraie
        demande.
      </P>
      <P>
        Vous n'avez rien à programmer. Demandez à Claude de poser deux barrières : une <B>règle d'interdiction</B>, et un{' '}
        <B>hook</B>, un petit programme qui contrôle chaque action avant qu'elle ait lieu.
      </P>
      <SchemaEtapes
        alt="Claude veut ouvrir un fichier. La règle et le hook vérifient le dossier. S'il est interdit, la lecture est bloquée ; sinon, Claude lit le fichier."
        etapes={[
          ['Claude', 'veut ouvrir un fichier'],
          ['La règle et le hook', 'vérifient son dossier'],
          ['Dossier interdit ?', 'la lecture est bloquée'],
          ['Sinon', 'Claude lit et travaille'],
        ]}
        legende="Le contrôle a lieu à chaque fois, même en mode Auto."
      />
      <AFaire titre="exclure ce qui ne doit pas être lu">
        <P>1. Remplacez les noms entre crochets par les vôtres, puis envoyez :</P>
        <PromptACopier titre="Protéger des dossiers" texte={PROMPT_EXCLURE} />
        <P>2. Vérifiez que le fichier de réglages contient des lignes de ce genre :</P>
        <CodeBlock filename=".claude/settings.json" language="json" code={REGLES_EXCLUSION} />
        <P>
          3. Ouvrez une nouvelle discussion et demandez à Claude de lire un fichier sans importance placé dans un dossier
          interdit. Il doit répondre qu'il n'y a pas accès.
        </P>
      </AFaire>
      <Encadre titre="Une barrière, pas un coffre-fort" attention>
        <P>
          Un programme lancé par Claude peut parfois contourner ces règles sans le vouloir. Les données d'élèves restent
          donc <B>hors du dossier relié</B>. L'exclusion sert pour tout le reste, et comme seconde sécurité.
        </P>
      </Encadre>

      <Sous>Des environnements existent déjà ?</Sous>
      <P>
        C'est normal : à la première ouverture, l'application peut en créer à partir des dossiers que vous utilisez le
        plus. Survolez une entrée et cliquez sur la roue dentée pour la modifier ou la supprimer.
      </P>

      <Sous>Ajouter un dossier plus tard</Sous>
      <Liste
        items={[
          <><B>Pour toutes les prochaines discussions</B> : modifiez l'environnement et complétez <B>Dossiers</B>.</>,
          <><B>Pour la discussion en cours</B> : bouton <B>+</B> à côté de la zone de saisie, puis <B>Ajouter un dossier</B>. Par exemple, un dossier de manuels que vous consultez une seule fois.</>,
        ]}
      />

      <Sous>Donner des consignes permanentes</Sous>
      <P>
        Chaque dossier peut contenir un fichier <C>CLAUDE.md</C> : des consignes que Claude lit au début de chaque
        discussion. Une fois la discussion commencée, ouvrez <B>Instructions</B> dans la carte <B>Environnement</B>, à côté
        du chat. S'il est vide, un bouton (<B>Draft for me</B> en anglais) demande à Claude un premier jet. Gardez-le court, par exemple :
      </P>
      <CodeBlock filename="CLAUDE.md" language="markdown" code={INSTRUCTIONS_COURS} />
      <Capture
        nom="claude/details"
        alt="À droite de la discussion, un volet montre l'environnement Cours, l'entrée Instructions, puis les fichiers modifiés."
        reperes={['L\'environnement de la discussion', 'Vos consignes permanentes (CLAUDE.md)', 'Les fichiers créés ou modifiés']}
      />
      <Doc
        liens={[
          { page: 'desktop#create-a-saved-environment', titre: 'Créer un environnement enregistré' },
          { page: 'desktop#add-folders-to-a-session', titre: 'Ajouter ou retirer des dossiers' },
          { page: 'memory', titre: 'CLAUDE.md et la mémoire' },
          { page: 'permissions#read-and-edit', titre: 'Les règles d\'interdiction' },
          { page: 'hooks-guide#block-edits-to-protected-files', titre: 'Protéger des fichiers avec un hook' },
        ]}
      />
    </Section>
  )
}
