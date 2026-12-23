import { CodeBlock } from '@/components/ui/code-block'
import { PromptACopier } from '@/components/tutorials/creer-un-skill/PromptACopier'
import { Capture } from './Capture'
import { SchemaCompactage, SchemaTokens } from './Schemas'
import { SchemaCache, SchemaSousChat } from './SchemasContexte'
import { Section } from './Section'
import { AFaire, B, C, Doc, Encadre, Lien, Liste, P, Sous } from './ui'

const PROMPT_LECTURE = `Propose-moi un sous-chat (une discussion séparée) pour lire toutes les fiches du dossier [Quatrième/Pythagore].
Il me faut seulement un tableau : nom du fichier, notion travaillée, difficulté, doublons éventuels.
Quand il a fini, récupère seulement son résumé, en vingt lignes au plus. Ne relis pas les fiches ici.`

const PROMPT_PARALLELE = `Prépare le chapitre [fonctions affines, 3e] avec trois sous-chats, un par document :
1. la fiche de cours ;
2. la fiche d'exercices et son corrigé ;
3. l'évaluation et son corrigé.
Fixe d'abord avec moi les notations et la liste des notions, et donne-les à chacun. Chacun écrit ses fichiers dans [Troisième/Fonctions affines] et termine par trois lignes de bilan.
Quand ils ont fini, vérifie que les trois documents sont cohérents entre eux.`

const PROMPT_RELECTURE = `Propose-moi un sous-chat pour relire [evaluation-thales.tex], sans lui raconter notre discussion.
Il refait chaque question, compare avec le corrigé et liste seulement les erreurs et les consignes ambiguës.
Ne corrige rien avant de m'avoir montré sa liste.`

const PROMPT_SEPARER = `Si tu repères un travail qui sort de cette tâche, ne le fais pas ici.
Propose-le-moi comme une tâche séparée, à lancer dans sa propre discussion.`

const PROMPT_REGLAGE = `Dans mon fichier de réglages personnel ~/.claude/settings.json, ajoute "autoCompactWindow": 400000.
Garde tous les réglages déjà présents. Montre-moi la modification avant de l'enregistrer.`

const GESTES = [
  ['Changer de modèle en cours de route', 'Tout est relu au prix fort : chaque modèle a son propre cache.', 'Choisissez le modèle au début. Pour en changer, ouvrez une nouvelle discussion.'],
  ['Reprendre après une longue pause', 'Le cache a expiré : le premier message relit tout.', 'Finissez la tâche avant de partir, ou compactez avant la pause plutôt qu\'au retour.'],
  ['Changer le niveau d\'effort', 'Sur la plupart des modèles, tout est relu. Les plus récents gardent le cache.', 'Réglez-le au début. Avec Opus, « Moyen » (medium) convient très bien le plus souvent.'],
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
      <SchemaTokens />
      <P>
        Voici ce qui surprend : le modèle ne se souvient de rien entre deux messages. À chaque envoi, l'application lui
        redonne <B>toute la discussion</B>. Une question d'une ligne, posée au bout de trois heures, fait donc relire les
        trois heures.
      </P>
      <P>Pour voir où vous en êtes, regardez la jauge sous la zone de saisie :</P>
      <Capture
        nom="claude/contexte"
        alt="La jauge de contexte indique 31 %. Un clic détaille ce qui prend la place : consignes, fichiers lus et messages."
        reperes={['La jauge de contexte', 'Ce qui occupe la place : souvent, les fichiers lus']}
      />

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
        <B>Sans effet sur le cache :</B> changer de mode de permission, modifier un fichier, appeler un skill, ouvrir un
        sous-chat. Faites-le librement.
      </P>

      <Sous>Le compactage à 400 000 tokens</Sous>
      <P>
        Quand la discussion devient trop longue, Claude la <B>compacte</B> : il la remplace par un résumé et continue. Vous
        ne perdez pas vos fichiers, et votre <C>CLAUDE.md</C> est relu. Mais des détails de la discussion peuvent
        disparaître. Une décision qui compte doit donc être écrite dans un fichier.
      </P>
      <SchemaCompactage seuil="le seuil de compactage : 400 000 tokens" />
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
        <B>Compacter ou effacer ?</B> Pour continuer la même tâche, compactez. Pour passer à autre chose dans la même
        discussion, tapez <C>/clear</C> : tout est remis à zéro, et vous ne payez même pas le résumé.
      </P>
      <P>
        N'attendez pas toujours le seuil. Entre deux étapes d'une longue tâche, compactez vous-même en disant quoi garder :
      </P>
      <PromptACopier titre="Compacter en gardant l'essentiel" texte="/compact garde les notations choisies, le plan du chapitre et la liste des fichiers créés" />
      <Capture
        nom="claude/compactage"
        alt="Après la commande /compact, la discussion affiche Conversation compactée, puis continue à partir d'un résumé."
        reperes={['Tout ce qui précède est remplacé par le résumé']}
      />
      <P>
        Si vous laissez une longue discussion inactive environ une heure, l'application peut aussi la résumer d'elle-même.
        Un message vous le signale ; vous n'avez rien à faire.
      </P>

      <Sous>Les sous-chats : travailler à côté</Sous>
      <P>
        C'est votre meilleur outil. Un <B>sous-chat</B> est une vraie discussion, ouverte depuis la vôtre et rangée juste en
        dessous dans la barre latérale. Il a son propre contexte. Il peut lire vingt fiches : dans votre discussion,{' '}
        <B>seul son résumé revient</B>.
      </P>
      <SchemaSousChat />
      <P>
        Claude en propose parfois de lui-même, quand il remarque un travail à part. Vous pouvez aussi le demander, en
        français. Une carte s'affiche alors :
      </P>
      <Capture
        nom="claude/tache-suggeree"
        alt="Claude propose une tâche séparée, avec deux boutons : Démarrer la session et Le faire ici."
        reperes={['Ouvrir le sous-chat : le bon choix, le plus souvent', 'Traiter la demande dans la discussion en cours']}
      />
      <P>
        S'il y a plusieurs tâches, <B>Tout démarrer</B> les lance ensemble. Copiez ces demandes et remplacez les passages
        entre crochets.
      </P>
      <PromptACopier titre="Lire beaucoup, garder peu" texte={PROMPT_LECTURE} />
      <PromptACopier titre="Produire en parallèle" texte={PROMPT_PARALLELE} />
      <PromptACopier titre="Obtenir un regard neuf" texte={PROMPT_RELECTURE} />
      <PromptACopier titre="Séparer ce qui sort du sujet" texte={PROMPT_SEPARER} />
      <P>
        Vos discussions peuvent se parler. Demandez par exemple : « Qu'a conclu la discussion sur l'évaluation de Thalès ? »
        Claude va la consulter, sans que vous ayez à tout recopier. Une fois le bilan récupéré, archivez le sous-chat.
      </P>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border border-emerald-500/40 bg-emerald-950/30 p-4 space-y-2">
          <p className="font-semibold text-emerald-200">Un sous-chat, oui</p>
          <Liste items={['lire un dossier entier ou un long PDF ;', 'produire plusieurs documents indépendants ;', 'faire relire sans parti pris.']} />
        </div>
        <div className="rounded-lg border border-amber-500/40 bg-amber-950/30 p-4 space-y-2">
          <p className="font-semibold text-amber-200">Un sous-chat, non</p>
          <Liste items={['corriger une phrase ou un exercice ;', 'poser une question sur ce qui vient d\'être dit.']} />
        </div>
      </div>
      <Encadre titre="Des sous-chats, pas des sous-agents">
        <P>
          Vous lirez aussi le mot <B>sous-agent</B>. C'est un assistant que Claude lance à l'intérieur de votre discussion.
          Ne les demandez pas : préférez les sous-chats. Un sous-chat s'ouvre d'un clic ; vous le lisez, vous le corrigez en
          route, vous le reprenez plus tard. Un sous-agent travaille dans l'ombre et ne laisse qu'un bilan.
        </P>
        <P>
          Les deux puisent dans votre forfait. N'en ouvrez pas dix pour une petite tâche, et demandez toujours un{' '}
          <B>résumé court</B>.
        </P>
      </Encadre>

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
        <p className="font-semibold text-white">À retenir : six réflexes</p>
        <Liste
          ordonnee
          items={[
            'Une tâche, une discussion.',
            'Le modèle et l\'effort se choisissent au début, et ne changent plus. Pour Opus, l\'effort « Moyen » suffit le plus souvent.',
            'Les grosses lectures vont dans un sous-chat, avec un résumé court.',
            'On change de sujet ? /clear, ou une nouvelle discussion.',
            'Le compactage est fixé à 400 000 tokens, et fait à la main entre deux étapes.',
            'Les décisions importantes sont écrites dans un fichier.',
          ]}
        />
      </div>
      <P>
        Pour aller plus loin : le parcours{' '}
        <Lien href="/claude-code/tutorials/parcours/prompt-craft">Communiquer avec un système d'agents IA</Lien> apprend à
        rédiger de bonnes demandes.
      </P>
      <Doc
        liens={[
          { page: 'prompt-caching', titre: 'Le cache' },
          { page: 'model-config#set-the-auto-compact-window', titre: 'Régler le compactage' },
          { page: 'context-window#what-survives-compaction', titre: 'Ce que le compactage conserve' },
          { page: 'desktop#work-across-sessions', titre: 'Faire communiquer les discussions' },
          { page: 'desktop#start-a-task-that-claude-suggests', titre: 'Les tâches suggérées' },
          { page: 'costs#why-usage-climbs-in-a-long-session', titre: 'Pourquoi la consommation grimpe' },
        ]}
      />
    </Section>
  )
}
