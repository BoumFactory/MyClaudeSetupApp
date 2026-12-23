import { Section } from './Section'
import { AFaire, B, Doc, Lien, Liste, P } from './ui'

export function SectionInstaller() {
  return (
    <Section id="cd-install">
      <P>
        Claude Desktop est l'application d'Anthropic pour Windows et macOS (et Linux, en version bêta). Elle contient déjà
        tout ce qu'il faut : vous n'avez pas de terminal à ouvrir ni d'autre logiciel à installer pour commencer.
      </P>
      <P>
        Il faut en revanche un <B>abonnement payant</B> (Pro, Max, Ultra, Team ou Enterprise). Avec un compte gratuit,
        l'application s'ouvre, mais l'onglet Code vous demande de passer à une offre payante.
      </P>
      <AFaire titre="installer et se connecter">
        <Liste
          ordonnee
          items={[
            <>Téléchargez l'application sur <Lien href="https://claude.com/download">claude.com/download</Lien>.</>,
            <>Ouvrez le fichier téléchargé, puis lancez Claude depuis le menu Démarrer (Windows) ou le dossier Applications (macOS).</>,
            <>Connectez-vous avec votre compte.</>,
          ]}
        />
        <P>
          Un doute à une étape ? Suivez le{' '}
          <Lien href="/claude-code/tutorials/claude-desktop-install">guide d'installation détaillé</Lien>.
        </P>
      </AFaire>
      <Doc
        liens={[
          { page: 'https://support.claude.com/fr/articles/10065433-installer-claude-desktop', titre: 'Installer Claude Desktop' },
          { page: 'desktop-quickstart', titre: 'Démarrer avec l\'application' },
        ]}
      />
    </Section>
  )
}
