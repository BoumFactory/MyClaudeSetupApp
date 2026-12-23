import { CodeBlock } from '@/components/ui/code-block'
import { PromptACopier } from '@/components/tutorials/creer-un-skill/PromptACopier'
import { Capture } from './Capture'
import { SchemaConsignes, SchemaEtapes } from './Schemas'
import { Section } from './Section'
import { AFaire, B, C, Doc, Encadre, Lien, Liste, P, Sous } from './ui'

const EMPLACEMENT = `Mes cours/
├── CLAUDE.md                 les consignes valables partout
├── .claude/
│   └── skills/
│       └── evaluation/
│           ├── SKILL.md      la fiche du skill
│           └── modele.tex    votre modèle de document
├── Quatrième/
└── Seconde/`

const PROMPT_CREER = `Utilise le skill skill-creator pour créer un skill nommé [evaluation], rangé dans .claude/skills de ce dossier.
But : préparer [mes évaluations de collège] à ma façon.
Pars de ces documents, que je trouve réussis : [chemin de deux ou trois fichiers].
Pose-moi d'abord les questions qui te manquent. Écris ensuite une première version courte, puis essaie-la sur [Thalès, 4e].`

const PROMPT_INTEGRER = `Je viens de corriger ton travail : [les questions doivent aller de la plus facile à la plus difficile].
Intègre cette remarque au skill [evaluation] :
- cherche d'abord si une consigne en parle déjà, et modifie-la au lieu d'en ajouter une seconde ;
- si une autre consigne dit le contraire, signale-la-moi ;
- reste bref.
Montre-moi l'avant et l'après, et attends mon accord pour enregistrer.`

const PROMPT_MENAGE = `Relis le skill [evaluation] et le CLAUDE.md de ce dossier. Liste :
- les consignes contradictoires ;
- les consignes en double ;
- ce qui est périmé ou ne sert plus ;
- ce que tu ferais de toi-même sans qu'on te le dise.
Propose une version plus courte. N'enregistre rien avant mon accord.`

const REGLE_ENTRETIEN = `## Entretien des skills

Quand je corrige un document produit avec un skill, demande-moi si la remarque vaut pour les prochaines fois.
Si oui, propose la modification du SKILL.md (avant / après) et attends mon accord.
Remplace la consigne concernée au lieu d'en empiler une nouvelle.`

export function SectionSkills() {
  return (
    <Section id="cd-skills">
      <P>
        Un <B>skill</B> est une fiche de consignes rangée dans un dossier. Elle explique à Claude comment faire une tâche
        précise <em>à votre façon</em> : vos évaluations, vos corrigés, vos diaporamas.
      </P>
      <P>
        Son intérêt : la <B>reproductibilité</B>. Sans skill, vous réexpliquez tout, et chaque document a une allure
        différente. Avec un skill, vous retrouvez la même structure, la même mise en forme et le même niveau d'exigence.
        Le texte, lui, ne sera jamais identique au mot près : Claude rédige à chaque fois. Vous relisez toujours.
      </P>

      <P>Une consigne peut vivre à trois endroits. Le skill est celui du milieu :</P>
      <SchemaConsignes fichier="CLAUDE.md" />

      <Sous>Le créer : c'est Claude qui écrit</Sous>
      <P>
        N'écrivez pas un skill à la main. Anthropic fournit un skill fait pour cela : <B>skill-creator</B>. Il pose des
        questions, rédige la fiche, puis aide à l'essayer. Vous apportez vos exemples et vos exigences.
      </P>
      <AFaire titre="créer votre premier skill">
        <Liste
          ordonnee
          items={[
            <>Cliquez sur <B>Plug-ins</B> dans la barre latérale, cherchez <C>skill-creator</C>, publié par Anthropic, et installez-le.</>,
            <>Rassemblez deux ou trois documents dont vous êtes content.</>,
            <>Ouvrez une nouvelle discussion dans l'environnement « Cours » et envoyez cette demande.</>,
          ]}
        />
        <PromptACopier titre="Créer un skill avec skill-creator" texte={PROMPT_CREER} />
      </AFaire>
      <P>
        <B>Ne cherchez pas la perfection.</B> Une première version courte, utilisée dès demain, vaut mieux qu'une longue fiche
        jamais essayée. Vous l'améliorerez à chaque usage. Pour être guidé pas à pas, suivez{' '}
        <Lien href="/claude-code/tutorials/creer-un-skill">Créer son propre skill</Lien>.
      </P>

      <Sous>L'utiliser dans l'application</Sous>
      <Liste
        items={[
          <><B>Sans rien faire</B> : demandez « prépare l'évaluation sur Thalès ». Si la description du skill correspond, Claude l'utilise de lui-même.</>,
          <><B>En l'appelant</B> : tapez <C>/</C> dans la zone de saisie, ou cliquez sur <B>+</B> puis <B>Commandes slash</B>. Choisissez le skill, écrivez votre demande à la suite, envoyez.</>,
        ]}
      />
      <Capture
        nom="claude/skills"
        alt="Après avoir tapé une barre oblique et le début d'un nom, la liste des skills s'affiche au-dessus de la zone de saisie."
        reperes={['Tapez / et le début du nom', 'Choisissez votre skill']}
      />
      <PromptACopier titre="Appeler un skill nommé « evaluation »" texte="/evaluation Thalès, 4e, une heure, avec un exercice sans calculatrice" />
      <P>Appelez-le par son nom quand le résultat compte : vous êtes sûr qu'il est utilisé.</P>

      <Sous>Où il est rangé</Sous>
      <P>Claude crée lui-même le dossier et les fichiers. Vérifiez seulement qu'ils sont au bon endroit :</P>
      <CodeBlock code={EMPLACEMENT} language="text" />
      <Liste
        items={[
          <><B>Dans le dossier de vos cours</B>, sous <C>.claude/skills/</C> : il sert dans l'environnement « Cours ». C'est le bon choix par défaut.</>,
          <><B>Dans votre compte utilisateur</B>, sous <C>~/.claude/skills/</C> : il sert dans tous vos environnements.</>,
        ]}
      />

      <AFaire titre="voir et essayer vos skills">
        <Liste
          ordonnee
          items={[
            <>Dans l'environnement « Cours », demandez : « Quels skills sont disponibles ? »</>,
            <>Tapez <C>/</C> et parcourez la liste. Certains sont fournis avec l'application.</>,
            <>Un skill tout juste ajouté n'apparaît pas ? Tapez <C>/reload-skills</C>.</>,
          ]}
        />
      </AFaire>

      <Sous>Un bon skill est court et sans contradiction</Sous>
      <P>
        Une fois utilisé, un skill reste dans la discussion jusqu'au bout. Chaque ligne inutile est donc relue à chaque
        message. Pire, deux consignes opposées obligent Claude à choisir, et il ne choisira pas toujours la même.
      </P>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-lg border border-amber-500/40 bg-amber-950/30 p-4 space-y-2">
          <p className="font-semibold text-amber-200">À éviter</p>
          <ul className="space-y-2 text-gray-300">
            <li>« Fais une évaluation claire, soignée et pédagogique. »</li>
            <li>« Quatre exercices. » Puis, plus loin : « Prévois cinq ou six exercices. »</li>
            <li>L'histoire du skill : « Avant, on faisait autrement, mais… »</li>
          </ul>
        </div>
        <div className="rounded-lg border border-emerald-500/40 bg-emerald-950/30 p-4 space-y-2">
          <p className="font-semibold text-emerald-200">À écrire</p>
          <ul className="space-y-2 text-gray-300">
            <li>« Quatre exercices, du plus simple au plus difficile. »</li>
            <li>« Barème sur 20, points indiqués à chaque question. »</li>
            <li>« Pars toujours de <C>modele.tex</C>, sans changer l'en-tête. »</li>
          </ul>
        </div>
      </div>
      <Liste
        items={[
          'Un skill par type de tâche. Un skill « à tout faire » ne fait rien de façon constante.',
          'Les consignes les plus importantes en haut de la fiche : après un compactage, la fin d\'une fiche longue peut être coupée.',
          'Ce qui doit rester exactement identique (en-tête, mise en page) va dans un fichier modèle, pas dans une phrase.',
          'Les longues explications vont dans des fichiers à part, que Claude ouvre au besoin. La documentation conseille moins de 500 lignes pour SKILL.md.',
        ]}
      />

      <Sous>Un skill s'entretient, avec l'aide de Claude</Sous>
      <P>
        Votre skill ne sera pas parfait du premier coup. À chaque correction, posez-vous la question : est-ce pour ce
        document, ou pour toutes les prochaines fois ? Dans le second cas, <B>corrigez le skill</B>. C'est Claude qui le
        modifie ; vous donnez la direction et vous validez.
      </P>
      <SchemaEtapes
        alt="Une boucle en quatre étapes : vous demandez un document, vous le corrigez, Claude propose de modifier le skill, vous validez. Le document suivant part de la nouvelle version."
        etapes={[
          ['Demander', 'une évaluation'],
          ['Corriger', '« trop long »'],
          ['Mettre à jour', 'Claude modifie le skill'],
          ['Valider', 'vous relisez l\'avant et l\'après'],
        ]}
        boucle="Le document suivant part de la nouvelle version"
        legende="La même remarque n'est faite qu'une fois."
      />
      <PromptACopier titre="Intégrer une remarque au skill" texte={PROMPT_INTEGRER} />
      <P>
        Vous pouvez en faire une habitude : placez cette règle dans le <C>CLAUDE.md</C> du dossier de vos cours. Claude
        pensera de lui-même à vous proposer la mise à jour.
      </P>
      <CodeBlock filename="CLAUDE.md" language="markdown" code={REGLE_ENTRETIEN} />
      <P>De temps en temps, une fois par période par exemple, faites le ménage :</P>
      <PromptACopier titre="Faire le ménage" texte={PROMPT_MENAGE} />
      <Encadre titre="Tester la nouvelle version">
        <P>
          Essayez le skill modifié dans une <B>nouvelle discussion</B>. Dans l'ancienne, Claude a encore la version
          précédente sous les yeux, et vos explications l'aident sans que vous le voyiez.
        </P>
      </Encadre>
      <Doc
        liens={[
          { page: 'desktop#use-skills', titre: 'Les skills dans l\'application' },
          { page: 'skills', titre: 'Le guide complet des skills' },
          { page: 'skills#run-evals-with-skill-creator', titre: 'Le skill-creator d\'Anthropic' },
          { page: 'skills#skill-content-lifecycle', titre: 'Ce que devient un skill dans la discussion' },
        ]}
      />
    </Section>
  )
}
