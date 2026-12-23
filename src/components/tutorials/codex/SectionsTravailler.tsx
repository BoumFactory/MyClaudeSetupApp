import { CodeBlock } from '@/components/ui/code-block'
import { PromptACopier } from '@/components/tutorials/creer-un-skill/PromptACopier'
import { Capture } from '@/components/tutorials/claude-desktop/Capture'
import { SchemaCompactage, SchemaConsignes, SchemaDiscussions, SchemaTokens } from '@/components/tutorials/claude-desktop/Schemas'
import { SchemaSousChat } from '@/components/tutorials/claude-desktop/SchemasContexte'
import { AFaire, B, C, Doc, Encadre, Lien, Liste, P, Sous } from '@/components/tutorials/claude-desktop/ui'
import { GUIDE_DESKTOP_URL } from '@/data/claude-desktop-guide'
import { SectionCodex } from './SectionCodex'

const DOC = 'https://learn.chatgpt.com/docs/'

const PROMPT_LECTURE = `Lis toutes les fiches du dossier [Quatrième/Pythagore].
Écris dans un fichier [resume-pythagore.md] un tableau : nom du fichier, notion travaillée, difficulté, doublons éventuels.
Vingt lignes au plus. Ne modifie aucune fiche.`

const EMPLACEMENT = `Mes cours/
├── AGENTS.md                 les consignes valables partout
├── .agents/
│   └── skills/
│       └── evaluation/
│           ├── SKILL.md      la fiche du skill
│           └── modele.tex    votre modèle de document
├── Quatrième/
└── Seconde/`

export function SectionChats() {
  return (
    <SectionCodex id="cx-chats">
      <P>
        <B>Une tâche, un chat. Tâche finie, chat archivé.</B> Un chat qui mélange trois sujets coûte plus cher et donne de
        moins bons résultats.
      </P>
      <SchemaDiscussions />
      <Capture
        nom="codex/discussion"
        alt="Un chat ouvert dans le projet Mes cours. À droite, le volet Résumé liste les fichiers produits."
        reperes={['Vos chats, rangés sous leur projet', 'Les fichiers produits, dans le volet Résumé']}
      />
      <AFaire titre="terminer une tâche">
        <P>Vérifiez les fichiers, puis faites un clic droit sur le chat dans la barre latérale :</P>
        <Capture
          nom="codex/archiver"
          alt="Le menu d'un chat est ouvert : Épingler, Renommer, Marquer comme non lu et Archiver."
          reperes={['Une nouvelle tâche ? Un nouveau chat', 'La tâche est finie ? Archivez-la']}
        />
      </AFaire>
      <P>
        Archiver ne touche pas à vos fichiers. Pour retrouver un chat : <B>Paramètres</B>, puis <B>Chats archivés</B>. Ne
        confondez pas avec <B>Supprimer</B>, juste en dessous dans le menu.
      </P>
      <Doc liens={[{ page: `${DOC}projects`, titre: 'Projets et chats' }]} />
    </SectionCodex>
  )
}

export function SectionContexte() {
  return (
    <SectionCodex id="cx-contexte">
      <P>
        Le <B>contexte</B> est la mémoire de travail d'un chat : vos messages, ses réponses, les fichiers lus. Il se mesure en{' '}
        <B>tokens</B>, de petits morceaux de mots.
      </P>
      <SchemaTokens />

      <Sous>Le compactage</Sous>
      <P>
        Quand le chat devient trop long, Codex le remplace par un résumé et continue. C'est automatique. Vous pouvez aussi le
        demander entre deux étapes : tapez <C>/</C>, puis choisissez <B>Compacter</B>.
      </P>
      <SchemaCompactage seuil="le seuil de compactage, propre à chaque modèle" />
      <Capture
        nom="codex/commandes"
        alt="Après avoir tapé une barre oblique, la liste des commandes s'affiche : Archiver, Compacter avec le pourcentage utilisé, Init, Mode plan et Modèle."
        reperes={[
          'Compacter, avec la part de contexte déjà utilisée',
          'Init : créer le fichier de consignes AGENTS.md',
          'Mode plan : Codex propose, vous validez, puis il agit',
        ]}
      />
      <Encadre titre="Faut-il fixer le seuil à 400 000 tokens, comme pour Claude ?">
        <P>
          Non. Certains modèles de Codex ont une mémoire plus petite que cela. Gardez le réglage automatique.
        </P>
      </Encadre>

      <Sous>Un chat à part pour les grosses lectures</Sous>
      <P>
        Ouvrez un second chat dans le même projet et confiez-lui la lecture. Il écrit son résumé dans un fichier ; votre chat
        principal ne lit que ce fichier. Codex a aussi des sous-agents, mais un chat séparé se suit et se corrige plus
        facilement.
      </P>
      <SchemaSousChat />
      <PromptACopier titre="À envoyer dans le second chat" texte={PROMPT_LECTURE} />
      <P>
        Le mécanisme est expliqué plus en détail dans la section{' '}
        <Lien href={`${GUIDE_DESKTOP_URL}#cd-contexte`}>Économiser le contexte</Lien> du guide Claude Desktop.
      </P>
      <Doc
        liens={[
          { page: `${DOC}reference/slash-commands`, titre: 'Les commandes' },
        ]}
      />
    </SectionCodex>
  )
}

export function SectionSkills() {
  return (
    <SectionCodex id="cx-skills">
      <P>
        Tout ce que vous répétez doit être écrit une fois pour toutes. Les consignes générales vont dans{' '}
        <C>AGENTS.md</C>, l'équivalent du <C>CLAUDE.md</C> de Claude. Les méthodes vont dans des <B>skills</B>.
      </P>
      <SchemaConsignes fichier="AGENTS.md" />
      <CodeBlock code={EMPLACEMENT} language="text" />
      <P>
        Un skill s'écrit de la même façon pour Claude et pour Codex : un dossier avec un fichier <C>SKILL.md</C>. Seul
        l'emplacement change, <C>.agents/skills</C> au lieu de <C>.claude/skills</C>.
      </P>
      <Capture
        nom="codex/skills"
        alt="La page Plugins, onglet Skills, liste les skills du projet Mes cours."
        reperes={['Ouvrez « Plugins »', 'Affichez l\'onglet « Skills »', '« Ajouter » prépare une demande pour créer un skill']}
      />
      <AFaire titre="appeler un skill">
        <P>
          Tapez <C>$</C> suivi de son nom. Codex peut aussi l'utiliser de lui-même quand votre demande correspond.
        </P>
        <PromptACopier titre="Appeler un skill nommé « evaluation »" texte="$evaluation Thalès, 4e, une heure, avec un exercice sans calculatrice" />
      </AFaire>
      <Liste
        items={[
          <>Vous venez de Claude ? <B>Paramètres</B>, puis <B>Importer</B>, permet de reprendre une configuration existante. Relisez le résultat.</>,
          <>Pour écrire un bon skill, suivez <Lien href="/claude-code/tutorials/creer-un-skill">Créer son propre skill</Lien>.</>,
        ]}
      />
      <Doc
        liens={[
          { page: `${DOC}build-skills`, titre: 'Les skills' },
          { page: `${DOC}agent-configuration/agents-md`, titre: 'AGENTS.md' },
        ]}
      />
    </SectionCodex>
  )
}

export function SectionDicter() {
  return (
    <SectionCodex id="cx-dicter">
      <Capture
        nom="codex/dicter"
        alt="Une demande dictée s'affiche dans la zone de saisie. Le micro est à gauche du bouton d'envoi."
        reperes={['Le micro : cliquez, parlez, relisez, envoyez']}
      />
      <P>
        À l'oral, on donne plus de détails. Relisez avant d'envoyer, surtout les nombres et les formules. D'après la
        documentation, la dictée est réservée aux offres payantes à partir de Plus. Sinon, la saisie vocale de Windows
        fonctionne partout : <C>Windows + H</C>.
      </P>
      <Doc liens={[{ page: `${DOC}prompting#use-voice-dictation`, titre: 'La dictée' }]} />
    </SectionCodex>
  )
}

export function SectionDonnees() {
  return (
    <SectionCodex id="cx-donnees">
      <Sous>Les plugins : seulement si un service vous sert</Sous>
      <P>
        La page <B>Plugins</B> relie Codex à d'autres services. Pour préparer des cours, vous en aurez rarement besoin.
        Canva figure au catalogue ; vérifiez dans l'application qu'il est proposé en France. Après une installation, ouvrez un
        nouveau chat.
      </P>
      <Sous>L'entraînement des modèles</Sous>
      <Encadre titre="À régler dès le premier jour" attention>
        <P>
          Avec un compte personnel, vos échanges peuvent servir à entraîner les modèles, et cela vaut aussi pour Codex. Pour
          refuser, ouvrez ChatGPT dans votre navigateur, puis les paramètres, la gestion des données, et désactivez{' '}
          <B>Améliorer le modèle pour tous</B>.
        </P>
      </Encadre>
      <P>Même avec ce réglage, ne confiez aucune donnée d'élève à Codex.</P>
      <Doc
        liens={[
          { page: `${DOC}plugins`, titre: 'Les plugins' },
          { page: 'https://help.openai.com/en/articles/7730893-data-controls-in-chatgpt', titre: 'La gestion des données' },
        ]}
      />
    </SectionCodex>
  )
}
