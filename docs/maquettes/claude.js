/* Écrans de Claude Desktop (onglet Code). Libellés relevés dans l'application, décembre 2026.
   Dossiers, discussions et personnes sont inventés. */
{
  const SESSIONS = ['4e · Évaluation Thalès', '2de · Diaporama vecteurs', '6e · Fiche fractions', '3e · Corrigé Pythagore']

  const cote = ({ actif = -1, nouveau, onglet, plugins, enfant } = {}) => `
    <div class="cote">
      <div class="onglets"><div>Chat</div><div>Cowork</div><div class="on"${n(onglet)}>Code</div></div>
      ${ligne('plus', 'Nouvelle session', { on: actif < 0, num: nouveau })}
      ${ligne('folder-kanban', 'Projets')}
      ${ligne('blocks', 'Plug-ins', { num: plugins })}
      <div class="tete">Récents</div>
      ${SESSIONS.map((s, k) => ligne('', s, { on: k === actif, fin: k === actif ? i('ellipsis') : '' })
        + (enfant && k === actif ? ligne('corner-down-right', enfant, { classe: 'sous' }) : '')).join('')}
      <div class="pied">${ligne('', '<div style="display:flex;gap:9px;align-items:center"><div class="rond">PM</div>Prof de maths</div>', { fin: '<div class="anneau"></div>' })}</div>
    </div>`

  const saisie = ({ texte, env = 'Cours', dossier = 'Mes cours', mode = 'Manuel', num = {}, on, plus, voix, extra = '' } = {}) => `
    <div class="saisie" style="position:relative">${extra}
      <div class="boite">
        <div class="texte ${texte ? '' : 'doux'}">${texte ?? 'Décrivez une tâche ou posez une question.'}</div>
        <div class="outils"><div${n(plus)} style="border-radius:8px">${i('plus')}</div>
          <div class="fin"><div${n(voix)} style="border-radius:8px;color:var(--doux)">${i('audio-lines')}</div><div class="envoi">${i('arrow-up')}</div></div></div>
      </div>
      <div class="rangee">
        <div class="puce ${on === 'env' ? 'on' : ''}"${n(num.env)}>${i('monitor')}${env}${i('chevron-down')}</div>
        <div class="puce"${n(num.dossier)}>${i('folder')}${dossier}${i('chevron-down')}</div>
        <div class="puce ${on === 'mode' ? 'on' : ''}"${n(num.mode)}>${i('hand')}${mode}${i('chevron-down')}</div>
        <div class="fin"><div class="puce ${on === 'contexte' ? 'on' : ''}"${n(num.contexte)}>${i('gauge')}31 %</div>
        <div class="puce"${n(num.modele)}>Opus${i('chevron-down')}</div></div>
      </div>
    </div>`

  const fenetre = (gauche, zone, droite = '') => `
    <div class="fenetre">
      <div class="titre">${i('menu')}${i('panel-left')}${i('arrow-left')}${i('arrow-right')}<div class="sys">${i('minus')}${i('square')}${i('x')}</div></div>
      <div class="corps ${droite ? 'panneau' : ''}">${gauche}<div class="zone">${zone}</div>${droite}</div>
    </div>`

  const accueil = (options, sus = '') => fenetre(cote(options.cote),
    `<div class="centre"><h1>Que voulez-vous que Claude fasse ?</h1></div>${saisie(options)}${sus}`)

  const discussion = (titre, fil, options = {}, droite, sus = '') => fenetre(cote({ actif: 0, ...options.cote }),
    `<div class="entete">${titre}<div class="fin">${i('terminal')}${i('panel-right')}${i('ellipsis')}</div></div><div class="fil">${fil}</div>${saisie({ mode: droite ? 'Manuel' : 'Accepter les modifications', ...options })}${sus}`, droite)

  APPS.claude = {
    accueil: () => accueil({ env: 'Local', cote: { onglet: 1 }, num: { env: 2, dossier: 3, mode: 4, modele: 5 } }),

    modes: () => accueil({ on: 'mode', num: { mode: 1 }, extra: menu('left:120px;bottom:44px;width:400px',
      deux('Manuel', 'Claude demande avant les modifications et la plupart des commandes.', { on: true, num: 2 })
      + deux('Accepter les modifications', 'Claude modifie les fichiers, mais demande avant les autres commandes.')
      + deux('Plan', 'Claude explore et propose un plan avant d\'agir.')
      + deux('Auto', 'Claude avance seul ; un contrôle vérifie les actions.')) }),

    environnements: () => accueil({ env: 'Local', on: 'env', num: { env: 1 }, extra: menu('left:0;bottom:44px;width:300px',
      '<div class="tete" style="padding-top:4px">Local</div>'
      + ligne('monitor', 'Local') + ligne('graduation-cap', 'Cours', { on: true, fin: i('settings') })
      + ligne('app-window', 'Applications professionnelles')
      + '<div class="tete">Cloud</div>' + ligne('cloud', 'Par défaut') + '<hr>'
      + ligne('plus', 'Nouvel environnement', { num: 2 })) }),

    'nouvel-environnement': () => accueil({ env: 'Local' }, '').replace(/<\/div>\s*$/, '') + `
      <div class="voile"><div class="dialogue">
        <h2>Nouvel environnement</h2>
        <div><p class="petit gras" style="margin-bottom:5px">S'exécute sur</p><div class="champ"${n(1)}>${i('monitor')}Votre ordinateur<div class="fin">${i('chevron-down')}</div></div></div>
        <div><p class="petit gras" style="margin-bottom:5px">Dossiers</p>
          <div class="champ"${n(2)}>${i('folder')}<div>Mes cours<div class="petit doux">Documents › Mes cours</div></div><div class="fin doux">${i('x')}</div></div>
          <div class="l doux" style="margin-top:5px">${i('plus')}Ajouter un dossier</div></div>
        <div class="actions">${bouton('Annuler')}${bouton('Créer l\'environnement', { plein: true, num: 3 })}</div>
      </div></div></div>`,

    approbation: () => discussion('4e · Évaluation Thalès',
      moi('Dans l\'exercice 2, remplace 7,5 cm par une longueur entière.')
      + '<div>Je remplace la longueur et je recalcule le corrigé pour que le résultat tombe juste.</div>'
      + `<div class="carte"><div class="gras">Claude souhaite modifier un fichier</div><div class="petit doux">Quatrième › Thalès › evaluation-thales.tex</div>
          <div class="diff"${n(1)}><div class="moins">- On donne AB = 7,5 cm et AC = 5 cm.</div><div class="plus">+ On donne AB = 8 cm et AC = 5 cm.</div></div>
          <div class="actions">${bouton('Refuser', { num: 3 })}${bouton('Autoriser une fois', { plein: true, num: 2 })}</div></div>`, { mode: 'Manuel' }),

    details: () => discussion('4e · Évaluation Thalès',
      moi('Prépare l\'évaluation sur Thalès, une heure, avec le corrigé.')
      + outil('file-text', '4 fichiers lus dans Quatrième › Thalès') + outil('pencil', '2 fichiers créés')
      + '<div>L\'évaluation et son corrigé sont prêts. Quatre exercices, du plus simple au plus difficile, notés sur 20.</div>', {},
      `<div class="droite">
        <div class="carte"${n(1)}><div class="gras">Environnement</div>${ligne('graduation-cap', 'Cours')}${ligne('folder', 'Mes cours')}<hr>
          ${ligne('scroll-text', 'Instructions', { fin: i('chevron-right'), num: 2 })}${ligne('brain', 'Mémoire', { fin: i('chevron-right') })}</div>
        <div class="carte"${n(3)}><div class="gras">Modifications</div>${ligne('file-plus', 'evaluation-thales')}${ligne('file-plus', 'corrige-thales')}</div>
        <div class="carte"><div class="gras">Contexte</div><div class="jauge"><i style="width:31%;background:var(--accent)"></i></div></div>
      </div>`),

    archiver: () => discussion('4e · Évaluation Thalès',
      moi('Cette tâche est terminée. Liste les fichiers créés.')
      + `<div>Deux fichiers, dans Quatrième › Thalès :<br>• evaluation-thales<br>• corrige-thales<br><br>Il ne reste rien à faire.</div>`,
      { cote: { nouveau: 1 } }, '',
      menu('left:-14px;top:196px;width:210px', ligne('pin', 'Épingler') + ligne('pencil', 'Renommer') + ligne('mail', 'Marquer comme non lu') + '<hr>' + ligne('archive', 'Archiver', { num: 2 }))),

    'tache-suggeree': () => discussion('4e · Évaluation Thalès',
      moi('Prépare l\'évaluation sur Thalès.')
      + '<div>L\'évaluation est prête. En lisant le dossier, j\'ai remarqué autre chose :</div>'
      + `<div class="carte"><div class="petit doux">Tâche suggérée</div><div class="gras">Corriger la fiche Pythagore</div><div>L'exercice 4 a deux réponses différentes dans l'énoncé et le corrigé.</div>
        <div class="actions">${bouton('Le faire ici', { num: 2 })}${bouton('Démarrer la session', { plein: true, num: 1 })}</div></div>`,
      { cote: { enfant: 'Fiche Pythagore' } }),

    contexte: () => discussion('4e · Évaluation Thalès',
      moi('Raccourcis l\'exercice 3.') + outil('pencil', 'evaluation-thales modifié') + '<div>C\'est fait : deux questions au lieu de quatre.</div>',
      { on: 'contexte', num: { contexte: 1 }, extra: menu('right:0;bottom:44px;width:320px;padding:14px', `
        <div class="gras" style="margin-bottom:8px">Fenêtre de contexte · 31 %</div>
        <div class="jauge"><i style="width:4%;background:#6b7fa3"></i><i style="width:3%;background:#8a9a8b"></i><i style="width:15%;background:#c9a24b"></i><i style="width:9%;background:#d97757"></i></div>
        ${[['#6b7fa3', 'Consignes de l\'application', '4 %'], ['#8a9a8b', 'CLAUDE.md et skills', '3 %'], ['#c9a24b', 'Fichiers lus', '15 %'], ['#d97757', 'Messages', '9 %']]
          .map(([c, t, v]) => `<div class="l" style="padding:5px 0"><div class="point" style="background:${c}"></div><span>${t}</span><div class="fin doux">${v}</div></div>`).join('')}`, 2) }),

    compactage: () => discussion('4e · Évaluation Thalès',
      moi('<code>/compact</code> garde les notations, le plan et la liste des fichiers')
      + `<div style="display:flex;align-items:center;gap:12px;color:var(--doux);padding:6px"${n(1)}><i style="flex:1;border-top:1px solid var(--bord)"></i>Conversation compactée<i style="flex:1;border-top:1px solid var(--bord)"></i></div>`
      + `<div class="carte"><div class="gras">Résumé conservé</div><div>• Notations : longueurs en cm, triangles ABC et ADE<br>• Plan : 4 exercices, une heure, sur 20<br>• Fichiers : evaluation-thales, corrige-thales</div></div>`
      + moi('Ajoute une question bonus.')),

    skills: () => discussion('4e · Évaluation Thalès', '', { texte: '/eva<span style="border-left:1.5px solid var(--texte);margin-left:1px"></span>', extra: menu('left:0;bottom:150px;width:460px',
      '<div class="tete" style="padding-top:4px">Skills</div>'
      + deux('/evaluation', 'Évaluation d\'une heure avec barème et corrigé, à ma façon.', { on: true, num: 2 })
      + deux('/fiche-exercices', 'Fiche progressive de 8 exercices, corrigés à part.')
      + deux('/diaporama', 'Diaporama de cours à projeter.')
      + '<div class="tete">Commandes</div>' + deux('/context', 'Afficher ce qui occupe le contexte.')) }).replace('/eva<', `<b${n(1)} style="font-weight:400;border-radius:6px">/eva</b><`),

    vocal: () => accueil({ voix: 1, texte: 'Prépare une fiche de dix calculs avec des fractions pour mes cinquièmes, avec le corrigé sur une seconde page.' }),

    connecteurs: () => accueil({ plus: 1, cote: { plugins: 3 }, extra: menu('left:0;bottom:102px;width:270px',
      ligne('paperclip', 'Ajouter des fichiers ou des photos') + ligne('folder-plus', 'Ajouter un dossier') + ligne('slash', 'Commandes slash')
      + ligne('plug', 'Connecteurs', { on: true, fin: i('chevron-right'), num: 2 }) + ligne('blocks', 'Plug-ins', { fin: i('chevron-right') }))
      + menu('left:276px;bottom:102px;width:230px', ligne('palette', 'Canva', { fin: i('check') }) + '<hr>' + ligne('search', 'Parcourir les connecteurs')) }),
  }
}
