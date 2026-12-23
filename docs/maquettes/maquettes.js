/* Outils communs. Ouvrir maquettes.html?app=claude&ecran=accueil ; sans paramètre, la liste des écrans. */
const APPS = {}

const i = (nom) => `<svg viewBox="0 0 24 24">${ICONES[nom] ?? console.error('icône absente : ' + nom)}</svg>`
/** Attribut de repère numéroté (cadre orange + pastille). */
const n = (numero) => (numero ? ` data-n="${numero}"` : '')
const ligne = (icone, texte, { on, fin = '', num, classe = '' } = {}) =>
  `<div class="l ${on ? 'on' : ''} ${classe}"${n(num)}>${icone ? i(icone) : ''}<span>${texte}</span>${fin ? `<div class="fin doux">${fin}</div>` : ''}</div>`
const deux = (titre, texte, { on, num } = {}) =>
  `<div class="l deux ${on ? 'on' : ''}"${n(num)}><div><div class="gras">${titre}</div><p>${texte}</p></div>${on ? `<div class="fin">${i('check')}</div>` : ''}</div>`
const menu = (style, contenu, num) => `<div class="menu" style="${style}"${n(num)}>${contenu}</div>`
const moi = (texte) => `<div class="moi">${texte}</div>`
const outil = (icone, texte) => `<div class="outil">${i(icone)}<span>${texte}</span></div>`
const bouton = (texte, { plein, num, icone } = {}) =>
  `<div class="b ${plein ? 'plein' : ''}"${n(num)}>${icone ? i(icone) : ''}${texte}</div>`

function afficher() {
  const q = new URLSearchParams(location.search)
  const app = q.get('app'), ecran = q.get('ecran')
  if (!APPS[app]?.[ecran]) {
    document.body.style.overflow = 'auto'
    document.body.innerHTML = Object.entries(APPS).map(([a, e]) =>
      `<h2>${a}</h2>` + Object.keys(e).map((k) => `<p><a href="?app=${a}&ecran=${k}">${k}</a></p>`).join('')).join('')
    return
  }
  document.body.className = app
  document.body.innerHTML = APPS[app][ecran]()
  for (const el of document.querySelectorAll('[data-n]')) {
    const r = el.getBoundingClientRect(), m = 3
    const d = document.createElement('div')
    d.className = 'repere'
    d.style.cssText = `left:${r.left - m}px;top:${r.top - m}px;width:${r.width + 2 * m}px;height:${r.height + 2 * m}px`
    // La pastille ne doit masquer ni une petite icône, ni le libellé au-dessus d'un champ.
    const place = r.width < 30 ? 'left:calc(50% - 12px);top:-29px'
      : el.classList.contains('champ') ? 'left:-31px;top:calc(50% - 12px)'
      : `left:${Math.max(-13, 5 - r.left)}px`
    d.innerHTML = `<b style="${place}">${el.dataset.n}</b>`
    document.body.append(d)
  }
}
