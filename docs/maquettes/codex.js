/* Écrans de Codex (application ChatGPT pour Windows). Libellés relevés dans l'application, décembre 2026.
   Projets, chats et personnes sont inventés. */
{
  const CHATS = ['Évaluation Thalès', 'Diaporama vecteurs', 'Fiche fractions']

  const cote = ({ actif = -1, page, nouveau, plugins, projet } = {}) => `
    <div class="cote">
      <div class="l"><b style="font-size:16px">Codex</b>${i('chevron-down')}<div class="fin" style="display:flex;gap:14px">${i('bell')}${i('search')}</div></div>
      ${ligne('square-pen', 'Nouveau chat', { on: actif < 0 && !page, num: nouveau })}
      ${ligne('library', 'Bibliothèque')}
      ${ligne('git-pull-request', 'Revue de code')}
      ${ligne('at-sign', 'Plugins', { on: page === 'plugins', num: plugins })}
      ${ligne('layout-grid', 'Plus')}
      <div class="tete">Projets</div>
      <div${n(projet)} style="border-radius:8px">${ligne('folder-open', 'Mes cours')}
      ${CHATS.map((c, k) => ligne('', c, { on: k === actif, classe: 'sous' })).join('')}</div>
      ${ligne('folder', 'Applications')}
      <div class="tete">Récents</div>
      ${ligne('', 'Idées pour la rentrée')}
      <div class="pied">${ligne('', '<div style="display:flex;gap:9px;align-items:center"><div class="rond">PM</div>Prof de maths</div>')}</div>
    </div>`

  const saisie = ({ texte, vide = 'Travaillez avec Codex', autorisation = 'Demander l\'approbation', on, num = {}, lieu, projet = 'Mes cours', extra = '' } = {}) => `
    <div class="saisie" style="position:relative">${extra}
      ${lieu ? `<div class="rangee"><div class="puce ${on === 'lieu' ? 'on' : ''}"${n(num.lieu)}>${i('laptop')}Sur cet ordinateur</div><div class="puce ${on === 'projet' ? 'on' : ''}"${n(num.projet)}>${i('folder')}${projet}</div></div>` : ''}
      <div class="boite">
        <div class="texte ${texte ? '' : 'doux'}">${texte ?? vide}</div>
        <div class="outils"><div${n(num.plus)} style="border-radius:8px">${i('plus')}</div>
          <div class="puce ${on === 'autorisation' ? 'on' : ''}"${n(num.autorisation)}>${autorisation}</div>
          <div class="fin"><div class="puce ${on === 'modele' ? 'on' : ''}"${n(num.modele)}>6 Luna <span class="doux">Élevé</span></div>
          <div${n(num.micro)} style="border-radius:8px">${i('mic')}</div><div class="envoi">${i('arrow-up')}</div></div></div>
      </div>
    </div>`

  const fenetre = (gauche, zone, droite = '') => `
    <div class="fenetre">
      <div class="titre">${i('panel-left')}${i('arrow-left')}${i('arrow-right')}<span>Fichier</span><span>Modifier</span><span>Affichage</span><span>Aide</span><div class="sys">${i('minus')}${i('square')}${i('x')}</div></div>
      <div class="corps ${droite ? 'panneau' : ''}">${gauche}<div class="zone">${zone}</div>${droite}</div>
    </div>`

  const accueil = (options = {}, sus = '') => fenetre(cote(options.cote),
    `<div class="centre">${i('square-terminal').replace('<svg', '<svg style="width:38px;height:38px;color:#b5b5b5;stroke-width:1.4"')}<h1>Que voulez-vous créer ?</h1></div>${saisie({ lieu: true, vide: 'Que voulez-vous faire ?', ...options })}${sus}`)

  const resume = (contenu) => `<div class="droite"><div style="display:flex" class="gras">Résumé<div style="margin-left:auto">${i('panel-right')}</div></div>${contenu}</div>`

  const discussion = (fil, options = {}, droite = '', sus = '') => fenetre(cote({ actif: 0, ...options.cote }),
    `<div class="entete">Évaluation Thalès ${i('chevron-down')}<div class="fin">${i('share')}</div></div><div class="fil">${fil}</div>${saisie(options)}${sus}`, droite)

  APPS.codex = {
    accueil: () => accueil({ cote: { nouveau: 1 }, num: { lieu: 2, projet: 3, autorisation: 4, modele: 5 } }),

    projet: () => accueil({ projet: 'Choisir un projet', on: 'projet', num: { projet: 1 }, extra: menu('left:150px;bottom:142px;width:270px',
      ligne('search', 'Rechercher des projets', { classe: 'doux' }) + ligne('folder', 'Mes cours', { on: true }) + ligne('folder', 'Applications') + '<hr>'
      + ligne('plus', 'Nouveau projet', { num: 2 }) + ligne('x', 'Ne pas travailler dans un projet')) }),

    'nouveau-projet': () => accueil({ projet: 'Choisir un projet' }) + `
      <div class="voile"><div class="dialogue">
        <div style="display:flex;align-items:center"><h2>Créer un projet</h2><div style="margin-left:auto">${i('x')}</div></div>
        <div><p class="petit" style="margin-bottom:5px">Nom du projet</p><div class="champ"${n(1)}>${i('folder')}Mes cours</div></div>
        <div><p class="petit gras" style="margin-bottom:5px">Dossiers sources</p>
          <div class="champ" style="flex-direction:column;padding:18px"><div class="doux">Ajouter un dossier enregistré sur <span style="color:var(--texte)">cet ordinateur</span></div>${bouton('Ajouter', { icone: 'folder-plus', num: 2 })}</div></div>
        <div class="actions">${bouton('Créer un projet', { plein: true, num: 3 })}</div>
      </div></div>`,

    autorisations: () => accueil({ on: 'autorisation', num: { autorisation: 1 }, extra: menu('left:20px;bottom:46px;width:560px',
      '<div class="l doux petit">Comment les actions ChatGPT devront-elles être approuvées ?</div>'
      + deux('Demander l\'approbation', 'Toujours demander avant de modifier les fichiers externes et d\'utiliser Internet', { on: true, num: 2 })
      + deux('Approuver à ma place', 'Demander l\'autorisation uniquement pour les actions détectées comme potentiellement dangereuses')) }),

    modele: () => accueil({ on: 'modele', num: { modele: 1 }, extra: menu('right:60px;bottom:50px;width:250px;padding:16px;text-align:center',
      `<div class="gras" style="color:var(--accent)">Élevé</div><div class="petit doux" style="margin-bottom:12px">6 Luna ›</div><div class="reglette"${n(2)}><i></i></div>`) }),

    discussion: () => discussion(
      moi('Prépare l\'évaluation sur Thalès, une heure, avec le corrigé.')
      + outil('file-text', 'Quatre fichiers lus') + outil('pencil', 'Deux fichiers créés')
      + '<div>L\'évaluation et son corrigé sont prêts. Quatre exercices, du plus simple au plus difficile, notés sur 20.</div>', { cote: { projet: 1 } },
      resume(`<div${n(2)} style="border-radius:8px"><div class="doux">Sorties</div>${ligne('file-text', 'evaluation-thales')}${ligne('file-text', 'corrige-thales')}</div>
        <div class="doux">Sources</div>${ligne('globe', 'Recherche web')}`)),

    archiver: () => discussion(
      moi('Cette tâche est terminée. Liste les fichiers créés.')
      + '<div>Deux fichiers : evaluation-thales et corrige-thales.<br>Il ne reste rien à faire.</div>', { cote: { nouveau: 1 } }, '',
      menu('left:-24px;top:248px;width:240px', ligne('pin', 'Épingler', { fin: 'P' }) + ligne('pencil', 'Renommer', { fin: 'R' })
        + ligne('eye', 'Marquer comme non lu', { fin: 'U' }) + '<hr>' + ligne('archive', 'Archiver', { fin: 'A', num: 2 }))),

    commandes: () => discussion('', { texte: '/', extra: menu('left:0;bottom:106px;width:100%',
      ligne('archive', 'Archiver <span class="doux">Archiver le chat actuel</span>')
      + ligne('circle-dashed', 'Compacter <span class="doux">Compresser le contexte de ce chat (42 % utilisé)</span>', { on: true, num: 1 })
      + ligne('file-text', 'Init <span class="doux">Créer un fichier AGENTS.md avec des instructions pour Codex</span>', { num: 2 })
      + ligne('lightbulb', 'Mode plan <span class="doux">Activez le mode plan</span>', { num: 3 })
      + ligne('box', 'Modèle', { fin: i('chevron-right') })) }),

    skills: () => fenetre(cote({ page: 'plugins', plugins: 1 }), `
      <div style="padding:26px 40px;display:flex;flex-direction:column;gap:18px">
        <div style="display:flex;align-items:center"><h1 style="font-size:22px">Plugins</h1><div style="margin-left:auto">${bouton('Ajouter', { plein: true, icone: 'plus', num: 3 })}</div></div>
        <div style="display:flex;gap:6px"><div class="puce">Plugins</div><div class="puce on"${n(2)}>Skills</div></div>
        <div class="gras">Mes cours</div>
        <div class="grille">${[['Evaluation', 'Évaluation d\'une heure, barème et corrigé'], ['Fiche exercices', 'Huit exercices, du simple au difficile'], ['Diaporama', 'Diaporama de cours à projeter'], ['Relecture', 'Vérifie calculs, notations et accents']]
          .map(([t, d]) => `<div style="display:flex;gap:11px;align-items:center"><div style="width:34px;height:34px;border-radius:9px;background:var(--actif);display:grid;place-items:center">${i('box')}</div><div style="min-width:0"><div class="gras">${t}</div><div class="petit doux">${d}</div></div><div class="doux" style="margin-left:auto">${i('check')}</div></div>`).join('')}</div>
      </div>`),

    dicter: () => accueil({ num: { micro: 1 }, texte: 'Prépare une fiche de dix calculs avec des fractions pour mes cinquièmes, avec le corrigé sur une seconde page.' }),
  }
}
