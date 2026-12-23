import { PromptACopier } from '@/components/tutorials/creer-un-skill/PromptACopier'
import { Capture } from './Capture'
import { SchemaDiscussions } from './Schemas'
import { Section } from './Section'
import { AFaire, B, C, Doc, Encadre, Liste, P, Sous } from './ui'

const PROMPT_CLOTURE = `Cette tâche est terminée. Avant que j'archive la discussion :
- liste les fichiers créés ou modifiés, avec leur emplacement ;
- dis-moi ce qui reste à faire, s'il reste quelque chose ;
- si une de mes remarques doit servir la prochaine fois, propose-moi de l'ajouter au CLAUDE.md ou au skill concerné. N'écris rien avant mon accord.`

const REMISES = [
  ['Continuer la même tâche, en plus léger', '/compact', 'un résumé'],
  ['Changer de sujet sans changer de discussion', '/clear', 'rien'],
  ['Garder une trace claire de chaque tâche', 'Nouvelle session', 'rien, et l\'ancienne reste dans la liste'],
]

const ETAPES = [
  ['Ouvrir', '« L\'évaluation sur Thalès »'],
  ['Travailler', 'Demander, relire, corriger'],
  ['Vérifier', 'Les fichiers sont au bon endroit'],
  ['Archiver', 'La liste reste claire'],
]

export function SectionDiscussions() {
  return (
    <Section id="cd-discussions">
      <P>
        La documentation parle de <em>session</em> : c'est une discussion, avec son propre historique. La règle tient en
        une ligne : <B>une tâche, une discussion. Tâche finie, discussion archivée.</B>
      </P>
      <ol className="grid gap-3 sm:grid-cols-4">
        {ETAPES.map(([titre, texte], i) => (
          <li key={titre} className="rounded-lg border border-white/15 bg-white/5 p-3">
            <p className="font-semibold text-emerald-200">{i + 1}. {titre}</p>
            <p className="mt-1 text-sm text-gray-300">{texte}</p>
          </li>
        ))}
      </ol>
      <P>
        Claude relit toute la discussion à chaque message. Si vous enchaînez l'évaluation de quatrième, le diaporama de
        seconde et un courrier, il traîne les trois sujets. Il devient moins précis et votre forfait se vide plus vite.
      </P>
      <SchemaDiscussions />
      <Liste
        items={[
          <><B>Même tâche</B> : « l'exercice 3 est trop long », « ajoute le corrigé ». Restez dans la discussion.</>,
          <><B>Autre tâche</B> : un autre chapitre, un autre document. Ouvrez-en une nouvelle.</>,
          <><B>Simple question en passant</B> : tapez <C>/btw</C> ou faites <C>Ctrl + ;</C> (<C>Cmd + ;</C> sur Mac). Une discussion annexe s'ouvre. Elle voit la discussion principale, mais ne l'alourdit pas.</>,
        ]}
      />

      <Sous>Repartir de zéro au même endroit : /clear</Sous>
      <P>
        Vous voulez passer à autre chose sans quitter cette discussion ? Tapez <C>/clear</C>. Claude oublie tout ce qui
        précède et repart avec un contexte vide. Vos fichiers et votre <C>CLAUDE.md</C> restent en place.
      </P>
      <PromptACopier titre="Remettre la discussion à zéro" texte="/clear" />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[32rem] text-left text-gray-300">
          <thead className="text-white">
            <tr className="border-b border-white/20">
              <th className="py-2 pr-4">Vous voulez…</th><th className="py-2 pr-4">Faites</th><th className="py-2">Claude garde</th>
            </tr>
          </thead>
          <tbody>
            {REMISES.map(([but, geste, garde]) => (
              <tr key={geste} className="border-b border-white/10 align-top">
                <td className="py-2 pr-4">{but}</td>
                <td className="py-2 pr-4 font-semibold text-white">{geste}</td>
                <td className="py-2">{garde}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <P>
        <C>/clear</C> est le geste le plus économique : il n'y a rien à résumer. Si Claude s'est trompé deux fois de suite au
        même endroit, c'est aussi le bon réflexe. Repartez de zéro avec une demande mieux formulée.
      </P>

      <Sous>Archivez souvent</Sous>
      <P>
        La liste de gauche se remplit vite. Au bout d'une semaine sans rangement, vous n'y retrouvez plus rien. Archivez
        chaque tâche dès qu'elle est finie. S'il en reste, demandez à Claude : « Archive les discussions dont la tâche est
        terminée, après m'en avoir montré la liste. »
      </P>

      <Sous>Vos fichiers ne sont pas dans la discussion</Sous>
      <P>
        Ils sont dans votre dossier. Archiver range la discussion ; vos cours restent en place. Et vous pouvez rouvrir une
        discussion archivée : survolez un titre dans la liste, cliquez sur <B>Grouper et trier</B>, puis <B>Tout
        afficher</B> et l'onglet des discussions archivées (<B>Archived</B>).
      </P>
      <Encadre titre="Une exception : l'option Worktree" attention>
        <P>
          Si vous avez activé <B>Worktree</B>, Claude travaille sur une copie du dossier, et archiver peut faire perdre ce
          qui n'a pas été enregistré avec Git. Cette option est désactivée par défaut : laissez-la ainsi pour vos cours.
        </P>
      </Encadre>

      <AFaire titre="ouvrir, nommer, archiver">
        <Capture
          nom="claude/archiver"
          alt="Le menu d'une discussion est ouvert dans la barre latérale : Épingler, Renommer, Marquer comme non lu et Archiver."
          reperes={['Une nouvelle tâche ? Une nouvelle session', 'La tâche est finie ? Archivez-la']}
        />
        <Liste
          ordonnee
          items={[
            <>Cliquez sur <B>Nouvelle session</B> dans la barre latérale, ou faites <C>Ctrl + N</C> (<C>Cmd + N</C> sur Mac). Vérifiez l'environnement.</>,
            <>Confiez une petite tâche à Claude, par exemple corriger les coquilles d'une fiche.</>,
            <>Cliquez sur le titre de la discussion pour lui donner un nom clair : « 4e, fiche Pythagore, coquilles ».</>,
            <>Quand le résultat vous convient, envoyez la demande ci-dessous.</>,
            <>Survolez la discussion dans la barre latérale, ouvrez son menu et choisissez <B>Archiver</B>.</>,
          ]}
        />
        <PromptACopier titre="Terminer une tâche proprement" texte={PROMPT_CLOTURE} />
      </AFaire>
      <Doc
        liens={[
          { page: 'desktop#work-in-parallel-with-sessions', titre: 'Plusieurs sessions en parallèle' },
          { page: 'desktop#archive-a-session', titre: 'Archiver une session' },
          { page: 'commands', titre: 'Les commandes, dont /clear' },
          { page: 'desktop#ask-a-side-question-without-derailing-the-session', titre: 'Poser une question annexe' },
        ]}
      />
    </Section>
  )
}
