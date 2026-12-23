import { AppWindow, FolderOpen, GraduationCap } from 'lucide-react'
import { CodeBlock } from '@/components/ui/code-block'
import { Section } from './Section'
import { AFaire, B, C, Doc, Encadre, Liste, P, Sous } from './ui'

const INSTRUCTIONS_COURS = `# Mes cours de mathématiques

- Un dossier par niveau, puis un dossier par chapitre.
- Les textes destinés aux élèves sont en français, avec tous les accents.
- Ne supprime et ne renomme aucun fichier sans me demander.
- Une évaluation est toujours accompagnée de son corrigé.`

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
        <Liste
          ordonnee
          items={[
            <>Ouvrez le sélecteur d'environnement, sous la zone de saisie. En bas du menu, choisissez <B>New environment</B> (nouvel environnement).</>,
            <>Dans <B>Runs on</B>, prenez <B>Your computer</B> (votre ordinateur). Si vous voyez des onglets, prenez <B>Local</B>.</>,
            <>Sous <B>Folders</B> (dossiers), ajoutez le dossier qui contient <B>tous vos cours</B> : le dossier principal, pas celui d'une classe.</>,
            <>Validez avec <B>Create environment</B> ou <B>Add environment</B>.</>,
            <>Choisissez ce nouvel environnement dans le sélecteur : votre prochaine discussion s'y ouvrira.</>,
          ]}
        />
        <P>
          Zone de saisie au milieu de la fenêtre ? Ouvrez le premier menu, puis <B>Environments</B> et <B>New
          environment</B>. Ce sous-menu n'apparaît qu'après une première discussion dans un dossier.
        </P>
        <P>
          Recommencez pour <B>Applications professionnelles</B>, avec un dossier <C>Applications</C> placé ailleurs que
          dans vos cours. Vous pouvez attendre d'en avoir besoin.
        </P>
      </AFaire>

      <Sous>Des environnements existent déjà ?</Sous>
      <P>
        C'est normal : à la première ouverture, l'application peut en créer à partir des dossiers que vous utilisez le
        plus. Survolez une entrée et cliquez sur la roue dentée pour la modifier (<B>Edit environment</B>) ou la supprimer.
      </P>

      <Sous>Ajouter un dossier plus tard</Sous>
      <Liste
        items={[
          <><B>Pour toutes les prochaines discussions</B> : modifiez l'environnement et complétez <B>Folders</B>.</>,
          <><B>Pour la discussion en cours</B> : bouton <B>+</B> à côté de la zone de saisie, puis <B>Add folder</B>. Par exemple, un dossier de manuels que vous consultez une seule fois.</>,
        ]}
      />

      <Sous>Donner des consignes permanentes</Sous>
      <P>
        Chaque dossier peut contenir un fichier <C>CLAUDE.md</C> : des consignes que Claude lit au début de chaque
        discussion. Une fois la discussion commencée, ouvrez <B>Instructions</B> dans la carte <B>Environment</B>, à côté du
        chat. S'il est vide, <B>Draft for me</B> demande à Claude un premier jet. Gardez-le court, par exemple :
      </P>
      <CodeBlock filename="CLAUDE.md" language="markdown" code={INSTRUCTIONS_COURS} />
      <Doc
        liens={[
          { page: 'desktop#create-a-saved-environment', titre: 'Créer un environnement enregistré' },
          { page: 'desktop#add-folders-to-a-session', titre: 'Ajouter ou retirer des dossiers' },
          { page: 'memory', titre: 'CLAUDE.md et la mémoire' },
        ]}
      />
    </Section>
  )
}
