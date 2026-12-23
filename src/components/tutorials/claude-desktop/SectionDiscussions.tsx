import { PromptACopier } from '@/components/tutorials/creer-un-skill/PromptACopier'
import { Section } from './Section'
import { AFaire, B, C, Doc, Encadre, Liste, P, Sous } from './ui'

const PROMPT_CLOTURE = `Cette tâche est terminée. Avant que j'archive la discussion :
- liste les fichiers créés ou modifiés, avec leur emplacement ;
- dis-moi ce qui reste à faire, s'il reste quelque chose ;
- si une de mes remarques doit servir la prochaine fois, propose-moi de l'ajouter au CLAUDE.md ou au skill concerné. N'écris rien avant mon accord.`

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
      <Liste
        items={[
          <><B>Même tâche</B> : « l'exercice 3 est trop long », « ajoute le corrigé ». Restez dans la discussion.</>,
          <><B>Autre tâche</B> : un autre chapitre, un autre document. Ouvrez-en une nouvelle.</>,
          <><B>Simple question en passant</B> : tapez <C>/btw</C> ou faites <C>Ctrl + ;</C> (<C>Cmd + ;</C> sur Mac). Une discussion annexe s'ouvre. Elle voit la discussion principale, mais ne l'alourdit pas.</>,
        ]}
      />

      <Sous>Vos fichiers ne sont pas dans la discussion</Sous>
      <P>
        Ils sont dans votre dossier. Archiver range la discussion ; vos cours restent en place. Et vous pouvez rouvrir une
        discussion archivée : survolez un titre dans la liste, cliquez sur <B>Group and sort</B>, puis <B>View all</B> et
        l'onglet <B>Archived</B>.
      </P>
      <Encadre titre="Une exception : l'option Worktree" attention>
        <P>
          Si vous avez activé <B>Worktree</B>, Claude travaille sur une copie du dossier, et archiver peut faire perdre ce
          qui n'a pas été enregistré avec Git. Cette option est désactivée par défaut : laissez-la ainsi pour vos cours.
        </P>
      </Encadre>

      <AFaire titre="ouvrir, nommer, archiver">
        <Liste
          ordonnee
          items={[
            <>Cliquez sur <B>+ New</B> dans la barre latérale, ou faites <C>Ctrl + N</C> (<C>Cmd + N</C> sur Mac). Vérifiez l'environnement.</>,
            <>Confiez une petite tâche à Claude, par exemple corriger les coquilles d'une fiche.</>,
            <>Cliquez sur le titre de la discussion pour lui donner un nom clair : « 4e, fiche Pythagore, coquilles ».</>,
            <>Quand le résultat vous convient, envoyez la demande ci-dessous.</>,
            <>Survolez la discussion dans la barre latérale, ouvrez son menu et choisissez <B>Archive</B>.</>,
          ]}
        />
        <PromptACopier titre="Terminer une tâche proprement" texte={PROMPT_CLOTURE} />
      </AFaire>
      <Doc
        liens={[
          { page: 'desktop#work-in-parallel-with-sessions', titre: 'Plusieurs sessions en parallèle' },
          { page: 'desktop#archive-a-session', titre: 'Archiver une session' },
          { page: 'desktop#ask-a-side-question-without-derailing-the-session', titre: 'Poser une question annexe' },
        ]}
      />
    </Section>
  )
}
