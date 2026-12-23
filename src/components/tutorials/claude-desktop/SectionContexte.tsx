import { CodeBlock } from '@/components/ui/code-block'
import { PromptACopier } from '@/components/tutorials/creer-un-skill/PromptACopier'
import { SchemaCache, SchemaSousChat } from './SchemasContexte'
import { Section } from './Section'
import { AFaire, B, C, Doc, Encadre, Lien, Liste, P, Sous } from './ui'

const PROMPT_LECTURE = `Lance un sous-agent pour lire toutes les fiches du dossier [Quatrième/Pythagore].
Il me faut seulement un tableau : nom du fichier, notion travaillée, difficulté, doublons éventuels.
Garde le contenu des fiches hors de notre discussion : je ne veux que le résumé, en vingt lignes au plus.`

const PROMPT_PARALLELE = `Prépare le chapitre [fonctions affines, 3e] avec trois sous-agents en parallèle :
1. la fiche de cours ;
2. la fiche d'exercices et son corrigé ;
3. l'évaluation et son corrigé.
Donne à chacun les mêmes notations et la même liste de notions. Chacun écrit ses fichiers dans [Troisième/Fonctions affines] et te renvoie trois lignes de bilan.
Vérifie ensuite que les trois documents sont cohérents entre eux.`

const PROMPT_RELECTURE = `Fais relire [evaluation-thales.tex] par un sous-agent qui n'a pas suivi notre discussion.
Il refait chaque question, compare avec le corrigé et liste seulement les erreurs et les consignes ambiguës.
Ne corrige rien avant de m'avoir montré sa liste.`

const PROMPT_SEPARER = `Si tu repères un travail qui sort de cette tâche, ne le fais pas ici.
Propose-le-moi comme une tâche séparée, à lancer dans sa propre discussion.`

const PROMPT_REGLAGE = `Dans mon fichier de réglages personnel ~/.claude/settings.json, ajoute "autoCompactWindow": 400000.
Garde tous les réglages déjà présents. Montre-moi la modification avant de l'enregistrer.`

const GESTES = [
  ['Changer de modèle en cours de route', 'Tout est relu au prix fort : chaque modèle a son propre cache.', 'Choisissez le modèle au début. Pour en changer, ouvrez une nouvelle discussion.'],
  ['Reprendre après une longue pause', 'Le cache a expiré : le premier message relit tout.', 'Finissez la tâche avant de partir, ou compactez avant la pause plutôt qu\'au retour.'],
  ['Changer le niveau d\'effort', 'Sur la plupart des modèles, tout est relu. Les plus récents gardent le cache.', 'Dans le doute, réglez-le au début.'],
  ['Compacter', 'La discussion est remplacée par un résumé : sa partie du cache est à refaire, mais elle est bien plus courte.', 'Faites-le entre deux étapes, pas au milieu.'],
  ['Accumuler beaucoup d\'images et de PDF', 'Au-delà d\'une limite, les plus anciens sont retirés et une partie est relue.', 'Joignez seulement les pages utiles.'],
]

export function SectionContexte() {
  return (
    <Section id="cd-contexte">
      <P>
        C'est la section la plus importante du guide. Un enseignant qui gère bien son contexte obtient de meilleures
        réponses et atteint moins vite les limites de son forfait.
      </P>

      <Sous>Le contexte : tout ce que Claude a sous les yeux</Sous>
      <P>
        Le <B>contexte</B>, c'est la mémoire de travail d'une discussion : vos messages, ses réponses, les fichiers lus, les
        consignes du <C>CLAUDE.md</C>, les skills utilisés. Il se mesure en <B>tokens</B>, de petits morceaux de mots.
      </P>
      <P>
        Voici ce qui surprend : le modèle ne se souvient de rien entre deux messages. À chaque envoi, l'application lui
        redonne <B>toute la discussion</B>. Une question d'une ligne, posée au bout de trois heures, fait donc relire les
        trois heures.
      </P>

      <Sous>Le cache : relire à tarif réduit</Sous>
      <P>
        Heureusement, le début de la discussion n'a pas changé depuis le message précédent. Il est gardé en{' '}
        <B>cache</B>, et relu à un tarif bien plus bas. Seule la fin, nouvelle, est comptée au prix fort. C'est automatique :
        vous n'avez rien à activer.
      </P>
      <SchemaCache />
      <P>
        Le cache compare le texte depuis le début. Si quelque chose change en route, tout ce qui suit est à relire. Et il
        s'efface après une période d'inactivité : <B>une heure</B> avec un abonnement, <B>cinq minutes</B> si vous avez
        dépassé votre forfait et payez à l'usage. Chaque message remet le compteur à zéro.
      </P>
      <div className="grid gap-3">
        {GESTES.map(([geste, effet, conseil]) => (
          <div key={geste} className="grid gap-1 rounded-lg border border-white/15 bg-white/5 p-4 md:grid-cols-3 md:gap-4">
            <p className="font-semibold text-amber-200">{geste}</p>
            <p className="text-gray-300">{effet}</p>
            <p className="text-gray-300"><B>Conseil :</B> {conseil}</p>
          </div>
        ))}
      </div>
      <P>
        <B>Sans effet sur le cache :</B> changer de mode de permission, modifier un fichier, appeler un skill, lancer un
        sous-agent. Faites-le librement.
      </P>

      <Sous>Le compactage à 400 000 tokens</Sous>
      <P>
        Quand la discussion devient trop longue, Claude la <B>compacte</B> : il la remplace par un résumé et continue. Vous
        ne perdez pas vos fichiers, et votre <C>CLAUDE.md</C> est relu. Mais des détails de la discussion peuvent
        disparaître. Une décision qui compte doit donc être écrite dans un fichier.
      </P>
      <P>
        Les modèles récents acceptent jusqu'à un million de tokens. Remplir cet espace serait une mauvaise idée : chaque
        message ferait relire une discussion énorme. Un réglage de <B>400 000 tokens</B> fixe un plafond raisonnable.
      </P>
      <Encadre titre="Vous avez sans doute déjà ce réglage">
        <P>
          Sur les modèles récents à un million de tokens, le réglage automatique vaut aujourd'hui 400 000. Le compactage se
          déclenche un peu avant, vers 367 000. Anthropic peut changer cette valeur pour un futur modèle : la fixer
          vous-même vous évite une surprise.
        </P>
      </Encadre>
      <AFaire titre="vérifier et fixer le seuil">
        <P>1. Dans une discussion où Claude a déjà répondu, tapez cette commande pour voir votre réglage :</P>
        <CodeBlock code="/autocompact" language="text" />
        <P>2. Pour fixer le seuil sur le modèle que vous utilisez :</P>
        <CodeBlock code="/autocompact 400k" language="text" />
        <P>
          3. Pour tous les modèles d'un coup, le réglage s'écrit dans le fichier <C>settings.json</C> du dossier{' '}
          <C>.claude</C> de votre compte utilisateur. Claude peut le faire pour vous :
        </P>
        <PromptACopier titre="Fixer le seuil pour tous les modèles" texte={PROMPT_REGLAGE} />
        <CodeBlock filename="~/.claude/settings.json" language="json" code={'{\n  "autoCompactWindow": 400000\n}'} />
        <P>
          Une valeur fixée avec la commande passe avant ce fichier, pour le modèle concerné. <C>/autocompact auto</C>{' '}
          revient au réglage d'Anthropic.
        </P>
      </AFaire>
      <P>
        <B>Ce que ce seuil fait, et ne fait pas.</B> Il limite la quantité relue à chaque message. Il ne prolonge pas le
        cache : pour cela, évitez les gestes du tableau ci-dessus.
      </P>
      <P>
        N'attendez pas toujours le seuil. Entre deux étapes d'une longue tâche, compactez vous-même en disant quoi garder :
      </P>
      <PromptACopier titre="Compacter en gardant l'essentiel" texte="/compact garde les notations choisies, le plan du chapitre et la liste des fichiers créés" />
      <P>
        Si vous laissez une longue discussion inactive environ une heure, l'application peut aussi la résumer d'elle-même.
        Un message vous le signale ; vous n'avez rien à faire.
      </P>

      <Sous>Les sous-chats : faire lire ailleurs</Sous>
      <P>
        C'est votre meilleur outil. Un <B>sous-agent</B> est un assistant que Claude lance depuis votre discussion. Il a son
        propre contexte. Il peut lire vingt fiches : dans votre discussion, <B>seul son résumé revient</B>.
      </P>
      <SchemaSousChat />
      <P>
        Claude en lance parfois de lui-même. Mais vous pouvez le demander, en français, sans commande particulière. Copiez
        ces demandes et remplacez les passages entre crochets.
      </P>
      <PromptACopier titre="Lire beaucoup, garder peu" texte={PROMPT_LECTURE} />
      <PromptACopier titre="Produire en parallèle" texte={PROMPT_PARALLELE} />
      <PromptACopier titre="Obtenir un regard neuf" texte={PROMPT_RELECTURE} />
      <P>
        Pour suivre leur travail, ouvrez le volet <B>Background tasks</B> (tâches en arrière-plan), qui apparaît dès qu'un
        sous-agent tourne. Un clic sur une ligne montre ce qu'il fait et permet de l'arrêter.
      </P>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border border-emerald-500/40 bg-emerald-950/30 p-4 space-y-2">
          <p className="font-semibold text-emerald-200">Un sous-agent, oui</p>
          <Liste items={['lire un dossier entier ou un long PDF ;', 'produire plusieurs documents indépendants ;', 'faire relire sans parti pris.']} />
        </div>
        <div className="rounded-lg border border-amber-500/40 bg-amber-950/30 p-4 space-y-2">
          <p className="font-semibold text-amber-200">Un sous-agent, non</p>
          <Liste items={['corriger une phrase ou un exercice ;', 'un travail fait d\'allers-retours avec vous ;', 'une question sur ce qui vient d\'être dit.']} />
        </div>
      </div>
      <Encadre titre="Un sous-agent n'est pas gratuit" attention>
        <P>
          Il consomme le même forfait que vous. Il allège votre discussion, donc tous les messages suivants, mais dix
          sous-agents pour une petite tâche coûtent plus cher qu'un seul échange. Demandez toujours un <B>résumé
          court</B> : de longs rapports rempliraient à nouveau votre discussion.
        </P>
      </Encadre>

      <Sous>Quand le travail mérite sa propre discussion</Sous>
      <P>
        Claude remarque parfois un problème sans rapport avec votre tâche et le propose à part. Cliquez alors sur{' '}
        <B>Start session</B> : une nouvelle discussion s'ouvre, rangée sous la vôtre dans la barre latérale.{' '}
        <B>Start all</B> les lance toutes, <B>Do it here</B> traite la demande sur place. Vous pouvez l'encourager :
      </P>
      <PromptACopier titre="Séparer ce qui sort du sujet" texte={PROMPT_SEPARER} />
      <P>
        Vos discussions peuvent ensuite se parler. Demandez par exemple : « Qu'a conclu la discussion sur l'évaluation de
        Thalès ? » Claude va la consulter, sans que vous ayez à tout recopier.
      </P>

      <AFaire titre="regarder votre contexte se remplir">
        <Liste
          ordonnee
          items={[
            <>Dans une discussion déjà bien avancée, tapez <C>/context</C> : vous voyez ce qui occupe la place.</>,
            <>Envoyez la demande « Lire beaucoup, garder peu » sur un vrai dossier de fiches.</>,
            <>Retapez <C>/context</C>. Le résumé est arrivé, pas les fiches.</>,
          ]}
        />
      </AFaire>

      <div className="rounded-xl border border-white/20 bg-white/5 p-5 space-y-3">
        <p className="font-semibold text-white">À retenir : cinq réflexes</p>
        <Liste
          ordonnee
          items={[
            'Une tâche, une discussion.',
            'Le modèle se choisit au début, et ne change plus.',
            'Les grosses lectures vont dans un sous-agent, avec un résumé court.',
            'Le compactage est fixé à 400 000 tokens, et fait à la main entre deux étapes.',
            'Les décisions importantes sont écrites dans un fichier.',
          ]}
        />
      </div>
      <P>
        Pour aller plus loin : le parcours{' '}
        <Lien href="/claude-code/tutorials/parcours/prompt-craft">Communiquer avec un système d'agents IA</Lien> apprend à
        rédiger de bonnes demandes, et la capsule{' '}
        <Lien href="/claude-code/tutorials/parcours/avance/av-subagents">Orchestrer des sous-agents spécialisés</Lien> montre
        comment répartir une séquence entière, avec un modèle adapté à chaque sous-agent.
      </P>
      <Doc
        liens={[
          { page: 'prompt-caching', titre: 'Le cache' },
          { page: 'model-config#set-the-auto-compact-window', titre: 'Régler le compactage' },
          { page: 'context-window#what-survives-compaction', titre: 'Ce que le compactage conserve' },
          { page: 'sub-agents', titre: 'Les sous-agents' },
          { page: 'desktop#start-a-task-that-claude-suggests', titre: 'Les tâches suggérées' },
          { page: 'costs#why-usage-climbs-in-a-long-session', titre: 'Pourquoi la consommation grimpe' },
        ]}
      />
    </Section>
  )
}
