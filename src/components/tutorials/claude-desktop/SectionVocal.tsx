import { PromptACopier } from '@/components/tutorials/creer-un-skill/PromptACopier'
import { Capture } from './Capture'
import { Section } from './Section'
import { AFaire, B, C, Doc, Encadre, Lien, Liste, P, Sous } from './ui'

const PROMPT_VRAC = `Je te dicte mes idées en vrac pour [la séance d'introduction aux probabilités, en 5e].
Ne produis rien pour l'instant. Remets-les en ordre : objectif, déroulé, matériel, points à éviter.
Pose-moi ensuite les questions qui te manquent, puis attends mon accord.

[votre dictée]`

export function SectionVocal() {
  return (
    <Section id="cd-vocal">
      <P>
        À l'oral, on donne plus de détails qu'au clavier : le contexte de la classe, ce qui a raté l'an dernier, ce que l'on
        ne veut pas. Claude en profite. Deux outils différents existent.
      </P>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/30 p-5 space-y-2">
          <p className="text-lg font-semibold text-white">Discuter</p>
          <p className="text-gray-300">
            Vous parlez, Claude <B>répond à voix haute</B> et transmet vos demandes à la discussion. Pratique pour réfléchir
            à deux ou suivre une tâche.
          </p>
        </div>
        <div className="rounded-xl border border-sky-500/40 bg-sky-950/30 p-5 space-y-2">
          <p className="text-lg font-semibold text-white">Dicter</p>
          <p className="text-gray-300">
            Vos paroles <B>deviennent du texte</B> dans la zone de saisie. Vous relisez, puis vous envoyez. Idéal pour une
            demande longue et précise.
          </p>
        </div>
      </div>

      <Sous>Discuter : « Talk to Claude »</Sous>
      <P>
        Dans l'onglet Code, cherchez le bouton <B>Talk to Claude</B> (parler à Claude) dans la zone de saisie : cinq barres
        verticales, la plus haute au milieu. Pour raccrocher, cliquez sur <B>End call</B>. Les demandes d'autorisation et
        les plans se valident toujours <B>à l'écran</B>.
      </P>
      <Capture
        nom="claude/vocal"
        alt="La zone de saisie contient une demande dictée. Le bouton pour parler à Claude, cinq barres verticales, est à gauche du bouton d'envoi."
        reperes={['Le bouton « Talk to Claude »']}
      />
      <P>
        La fonction est en bêta sur les offres Pro, Max, Ultra et Team. Si le bouton n'apparaît pas, votre compte ou votre
        version ne l'a pas encore.
      </P>

      <Sous>Dicter : la saisie rapide, ou Windows</Sous>
      <Liste
        items={[
          <><B>Quick write</B> (saisie rapide), fournie avec Claude Desktop, tape vos paroles à l'endroit du curseur dans presque toutes les applications. Activez <B>Dictate anywhere</B> dans <B>Settings</B>, <B>Desktop app</B>. Maintenez ensuite <C>Ctrl droit</C> sous Windows (<C>Cmd droite</C> sur Mac), parlez, relâchez. Elle est en bêta et absente des offres Team et Enterprise.</>,
          <><B>La saisie vocale de Windows</B> : placez le curseur dans la zone de saisie et faites <C>Windows + H</C>. Elle ne dépend pas de Claude.</>,
        ]}
      />
      <Encadre titre="Et la commande /voice ?">
        <P>
          Vous la croiserez peut-être en ligne. La documentation la décrit pour le terminal et pour VS Code, pas pour
          l'onglet Code de Claude Desktop. Utilisez plutôt les outils ci-dessus.
        </P>
      </Encadre>

      <AFaire titre="dicter une demande en vrac">
        <P>
          Collez ce texte, puis placez le curseur à la fin et dictez pendant une minute, sans chercher vos mots. Claude
          remettra de l'ordre.
        </P>
        <PromptACopier titre="Partir d'idées dictées" texte={PROMPT_VRAC} />
        <P>
          Relisez avant d'envoyer, surtout les nombres et les formules : « x au carré plus un » peut se comprendre de deux
          façons.
        </P>
      </AFaire>
      <Encadre titre="Votre voix quitte l'ordinateur" attention>
        <P>
          Quick write envoie l'audio à Anthropic, y compris les voix proches. N'utilisez pas ces outils en classe, et ne
          citez aucun élève. Le détail est dans l'article sur la{' '}
          <Lien href="https://support.claude.com/fr/articles/18981055-utiliser-la-saisie-rapide-dans-claude-desktop">saisie rapide</Lien>.
        </P>
      </Encadre>
      <Doc
        liens={[
          { page: 'desktop#talk-to-claude-in-a-voice-call', titre: 'Parler à Claude dans l\'onglet Code' },
          { page: 'https://support.claude.com/fr/articles/18981055-utiliser-la-saisie-rapide-dans-claude-desktop', titre: 'La saisie rapide' },
          { page: 'https://support.microsoft.com/fr-fr/accessibility/windows/use-voice-typing-to-talk-instead-of-type-on-your-pc', titre: 'La saisie vocale de Windows (Microsoft)' },
        ]}
      />
    </Section>
  )
}
