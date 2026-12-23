import { CodeBlock } from '@/components/ui/code-block'
import { PromptACopier } from '@/components/tutorials/creer-un-skill/PromptACopier'
import { Capture } from '@/components/tutorials/claude-desktop/Capture'
import { AFaire, B, Doc, Encadre, Lien, Liste, P, Sous } from '@/components/tutorials/claude-desktop/ui'
import { SectionCodex } from './SectionCodex'

const DOC = 'https://learn.chatgpt.com/docs/'

const PROMPT_VISITE = `Regarde comment ce dossier est organisé, sans rien modifier.
Dis-moi en dix lignes ce que tu y trouves : les niveaux, les types de documents, les formats de fichiers.
Signale ce qui te paraît mal rangé ou en double, sans y toucher.`

const PROMPT_EXPLORER = `J'enseigne les mathématiques et je débute avec l'application Codex. J'utilisais [Claude Desktop].
Consulte la documentation officielle à jour, puis dis-moi en une page :
- ce que Codex fait et que je n'avais pas, utile pour préparer des cours ;
- ce qui me manquera, et comment faire autrement ;
- les trois réglages à faire en premier.
Donne le lien de la page pour chaque point. Dis-le si tu n'es pas sûr.`

export function SectionInstaller() {
  return (
    <SectionCodex id="cx-installer">
      <P>
        Codex est l'agent d'OpenAI. Il n'a plus d'application à lui : c'est un espace de <B>l'application ChatGPT</B> pour
        ordinateur. Comme Claude dans son onglet Code, il lit, corrige et crée des fichiers <B>dans vos dossiers</B>.
      </P>
      <AFaire titre="installer et choisir Codex">
        <Liste
          ordonnee
          items={[
            <>Téléchargez l'application sur <Lien href="https://chatgpt.com/download/">chatgpt.com/download</Lien>, ou installez-la depuis le Microsoft Store.</>,
            <>Connectez-vous avec votre compte ChatGPT.</>,
            <>En haut de la barre latérale, ouvrez le menu et choisissez <B>Codex</B>.</>,
          ]}
        />
        <P>Vous préférez une commande ? Dans PowerShell :</P>
        <CodeBlock code="winget install --id 9PLM9XGG6VKS -s msstore" language="powershell" />
      </AFaire>
      <P>
        Un <B>compte gratuit</B> permet d'essayer, avec un petit modèle et peu de réserve. Pour un usage régulier, il faut une
        offre payante. ChatGPT et Codex puisent dans la même réserve ; les limites changent souvent, consultez les{' '}
        <Lien href={`${DOC}pricing`}>offres à jour</Lien>.
      </P>
      <Sous>Presque comme Claude, mais pas tout à fait</Sous>
      <P>
        L'essentiel est commun : des dossiers reliés, des discussions, des skills. Mais certaines fonctions manquent, d'autres
        s'ajoutent, et tout change souvent. Ce guide donne les bases. Pour la suite, <B>explorez</B>, et surtout faites
        explorer l'outil par lui-même : demandez à Codex, ou à Claude, ce qu'il sait faire pour vous.
      </P>
      <PromptACopier titre="Faire explorer les possibilités" texte={PROMPT_EXPLORER} />
      <P>Recommencez quand une tâche vous paraît longue ou répétitive : « Existe-t-il un moyen plus efficace de faire cela ? »</P>
      <Encadre titre="Un bandeau parle de « bac à sable » ?">
        <P>
          C'est une protection : Codex exécute ses commandes dans un espace limité de Windows. Acceptez la mise en place.
          Windows peut demander une validation d'administrateur.
        </P>
      </Encadre>
      <Doc
        liens={[
          { page: `${DOC}app`, titre: 'L\'application' },
          { page: `${DOC}windows/windows-app`, titre: 'Codex sous Windows' },
        ]}
      />
    </SectionCodex>
  )
}

export function SectionEcran() {
  return (
    <SectionCodex id="cx-ecran">
      <P>Cinq endroits suffisent pour commencer :</P>
      <Capture
        nom="codex/accueil"
        alt="Fenêtre de Codex : Nouveau chat dans la barre latérale, le lieu d'exécution et le projet au-dessus de la zone de saisie, puis les autorisations et le modèle en dessous."
        reperes={[
          'Ouvrir un nouveau chat',
          'Le lieu de travail : gardez « Sur cet ordinateur »',
          'Le projet, c\'est-à-dire vos dossiers',
          'Ce que Codex peut faire sans demander',
          'Le modèle et son niveau d\'effort',
        ]}
      />

      <Sous>Choisir les autorisations</Sous>
      <Capture
        nom="codex/autorisations"
        alt="Le menu des autorisations propose Demander l'approbation et Approuver à ma place."
        reperes={['Ouvrez le menu', 'Pour débuter, choisissez « Demander l\'approbation »']}
      />
      <P>
        Attention, le réglage de départ est <B>Approuver à ma place</B> : Codex ne vous consulte que pour les actions
        jugées risquées. Selon votre compte, un <B>Accès complet</B> peut aussi apparaître : évitez-le.
      </P>
      <P>
        Comme avec Claude, cette prudence sert surtout à comprendre. Après une ou deux tâches, repassez sur{' '}
        <B>Approuver à ma place</B> pour travailler sans interruption.
      </P>
      <P>
        Dans les deux cas, Codex peut modifier les fichiers du projet. <B>Une sauvegarde à jour</B> de vos cours reste
        indispensable.
      </P>

      <Sous>Régler le modèle et l'effort</Sous>
      <Capture
        nom="codex/modele"
        alt="Un curseur règle l'effort, ici sur Élevé. Le nom du modèle est affiché juste au-dessus."
        reperes={['Cliquez sur le nom du modèle', 'Le curseur : plus il est à droite, plus Codex réfléchit']}
      />
      <P>
        Un effort élevé donne un travail plus soigné, mais vide la réserve plus vite. Gardez-le pour un sujet complet ;
        baissez-le pour corriger des coquilles. Les modèles proposés dépendent de votre offre.
      </P>
      <Doc
        liens={[
          { page: `${DOC}permission-modes`, titre: 'Les autorisations' },
          { page: `${DOC}model-selection`, titre: 'Choisir un modèle' },
        ]}
      />
    </SectionCodex>
  )
}

export function SectionProjet() {
  return (
    <SectionCodex id="cx-projet">
      <P>
        Un <B>projet</B> relie Codex à un ou plusieurs dossiers. C'est l'équivalent des environnements de Claude Desktop. La
        règle est la même : <B>un projet par type de travail</B>. Un pour vos cours, un autre pour vos applications.
      </P>
      <Encadre titre="Avant de relier vos cours" attention>
        <P>
          Sortez du dossier les notes, les copies nominatives et les listes de classe. Ce que Codex lit est envoyé à OpenAI.
        </P>
      </Encadre>
      <AFaire titre="créer le projet de vos cours">
        <Capture
          nom="codex/projet"
          alt="Le menu Choisir un projet est ouvert, avec l'entrée Nouveau projet."
          reperes={['Ouvrez « Choisir un projet »', 'Cliquez sur « Nouveau projet »']}
        />
        <Capture
          nom="codex/nouveau-projet"
          alt="La fenêtre Créer un projet : le nom du projet, les dossiers sources et le bouton Créer un projet."
          reperes={['Donnez un nom', 'Ajoutez le dossier qui contient tous vos cours', 'Validez']}
        />
        <P>Vérifiez que le projet est bien affiché au-dessus de la zone de saisie, puis envoyez cette première demande :</P>
        <PromptACopier titre="Faire visiter le dossier" texte={PROMPT_VISITE} />
      </AFaire>
      <P>
        Si vous reliez plusieurs dossiers, vos consignes et vos skills ne sont trouvés que dans le <B>dossier principal</B>.
        Le plus simple est de n'en relier qu'un.
      </P>
      <Doc liens={[{ page: `${DOC}projects`, titre: 'Les projets' }]} />
    </SectionCodex>
  )
}
