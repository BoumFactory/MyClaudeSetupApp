import { Section } from './Section'
import { B, Doc, Encadre, Liste, P } from './ui'

export function SectionProjets() {
  return (
    <Section id="cd-projets">
      <P>
        Vous verrez peut-être une entrée <B>Projects</B> (projets) dans la barre latérale. <B>Vous n'en avez pas forcément
        besoin.</B> Un environnement relié à vos dossiers, avec de bons skills, couvre l'essentiel du travail d'un
        enseignant.
      </P>
      <P>Le mot désigne aujourd'hui deux choses :</P>
      <Liste
        items={[
          <><B>Les nouveaux projets</B>, en bêta et ouverts progressivement. Vous confiez vos demandes à une seule conversation ; Claude les répartit entre plusieurs fils de travail. Ces fils tournent par défaut <B>en ligne</B>, sur les serveurs d'Anthropic, avec des fichiers que vous y déposez.</>,
          <><B>Les projets classiques</B>, hors de l'onglet Code. Ils regroupent des conversations et des documents de référence.</>,
        ]}
      />
      <Encadre titre="Pourquoi commencer sans">
        <Liste
          items={[
            'Vos cours restent sur votre ordinateur, dans vos dossiers : rien à déposer ailleurs.',
            'Les consignes sont dans CLAUDE.md, les méthodes dans vos skills.',
            'Un projet consomme le forfait plus vite qu\'une discussion seule, car plusieurs fils travaillent en même temps.',
          ]}
        />
      </Encadre>
      <P>
        Un projet devient intéressant pour un chantier de plusieurs semaines que vous alimentez au fil de l'eau, et qui doit
        avancer ordinateur éteint. Vous y viendrez si le besoin se présente.
      </P>
      <Doc
        liens={[
          { page: 'claude-projects', titre: 'Les nouveaux projets' },
          { page: 'https://support.claude.com/fr/articles/9517075-qu-est-ce-que-les-projets', titre: 'Que sont les projets ?' },
        ]}
      />
    </Section>
  )
}
