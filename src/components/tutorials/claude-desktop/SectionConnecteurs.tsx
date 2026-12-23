import { PromptACopier } from '@/components/tutorials/creer-un-skill/PromptACopier'
import { Capture } from './Capture'
import { SchemaEtapes } from './Schemas'
import { Section } from './Section'
import { AFaire, B, Doc, Lien, Liste, P, Sous } from './ui'

const PROMPT_CANVA = `Avec le connecteur Canva, crée une affiche A4 pour la salle : « Les étapes pour résoudre un problème ».
Cinq étapes courtes, lisibles à trois mètres, sans image décorative inutile.
Montre-moi d'abord le texte. Quand je l'ai validé, crée l'affiche et donne-moi le lien.`

export function SectionConnecteurs() {
  return (
    <Section id="cd-connecteurs">
      <P>
        Un <B>connecteur</B> relie Claude à un service extérieur. Pour préparer des cours, vous en aurez <B>rarement
        besoin</B> : vos fichiers sont déjà dans l'environnement. N'en ajoutez un que si un service vous sert vraiment.
      </P>
      <SchemaEtapes
        alt="Vous faites une demande à Claude. Claude passe par le connecteur, qui agit dans votre compte Canva."
        etapes={[
          ['Vous', '« Crée une affiche »'],
          ['Claude', 'rédige et organise'],
          ['Le connecteur', 'transmet la demande'],
          ['Canva', 'crée dans votre compte'],
        ]}
        legende="Vos fichiers de cours, eux, sont lus directement : aucun connecteur n'est nécessaire."
      />

      <Sous>Un exemple utile : Canva</Sous>
      <P>
        Si vous faites déjà vos affiches ou vos supports avec Canva, son connecteur permet à Claude de retrouver vos
        créations, d'en préparer de nouvelles et de les exporter.
      </P>
      <AFaire titre="seulement si vous utilisez Canva">
        <Capture
          nom="claude/connecteurs"
          alt="Le menu + est ouvert sur Connecteurs : Canva est relié, et une entrée permet de parcourir les connecteurs."
          reperes={['Le bouton +', 'Connecteurs, puis « Parcourir les connecteurs »', 'L\'autre chemin : Plug-ins, dans la barre latérale']}
        />
        <Liste
          ordonnee
          items={[
            <>Cliquez sur <B>+</B> à côté de la zone de saisie.</>,
            <>Choisissez <B>Ajouter des connecteurs</B>, ou <B>Connecteurs</B> puis <B>Parcourir les connecteurs</B>. Si aucun n'apparaît, cliquez sur <B>Plug-ins</B> dans la barre latérale.</>,
            <>Cherchez Canva, lancez la connexion et identifiez-vous sur votre compte Canva.</>,
            <>De retour dans la discussion, essayez cette demande.</>,
          ]}
        />
        <PromptACopier titre="Une affiche avec Canva" texte={PROMPT_CANVA} />
      </AFaire>

      <Sous>Explorer la liste</Sous>
      <P>
        Agenda, espace de stockage, outils de présentation : le{' '}
        <Lien href="https://claude.com/marketplace/plugins">catalogue</Lien> s'agrandit souvent. Parcourez-le quand un besoin
        revient dans votre travail, et cherchez le nom du service que vous utilisez déjà.
      </P>
      <Liste
        items={[
          <>Un connecteur donne à Claude les droits de <B>votre</B> compte. Ne reliez pas une messagerie ou un espace qui contient des données d'élèves.</>,
          <>Vous ne vous en servez plus ? Retirez-le : <B>Personnaliser</B> ou <B>Plug-ins</B> dans la barre latérale, puis <B>Connecteurs</B>.</>,
        ]}
      />
      <P>
        Les réglages et les précautions sont détaillés dans{' '}
        <Lien href="/claude-code/tutorials/connecteurs">Connecteurs, serveurs MCP et clés API</Lien>.
      </P>
      <Doc
        liens={[
          { page: 'desktop#connect-external-tools', titre: 'Connecter des outils' },
          { page: 'https://support.claude.com/fr/articles/11176164-utiliser-les-connecteurs-pour-etendre-les-capacites-de-claude', titre: 'Utiliser les connecteurs' },
          { page: 'https://claude.com/marketplace/plugins/canva-connector', titre: 'La fiche de Canva' },
        ]}
      />
    </Section>
  )
}
