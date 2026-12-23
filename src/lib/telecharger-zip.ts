/**
 * Enregistre côté navigateur le ZIP renvoyé par une route /api/download*.
 * Lève une erreur au message affichable si la réponse n'est pas une archive complète.
 */
export async function enregistrerZip(response: Response, nomFichier: string): Promise<void> {
  if (!response.ok) {
    const corps = await response.json().catch(() => null)
    throw new Error(corps?.message || corps?.error || `Le serveur a répondu avec l'erreur ${response.status}.`)
  }

  const blob = await response.blob()
  const taille = Number(response.headers.get('Content-Length'))
  const signature = await blob.slice(0, 2).text()
  if (signature !== 'PK' || (taille && blob.size !== taille)) {
    throw new Error('L\'archive reçue est incomplète. Relancez le téléchargement.')
  }

  const url = window.URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = nomFichier
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  // Libérer l'URL tout de suite peut annuler l'enregistrement dans certains navigateurs
  setTimeout(() => window.URL.revokeObjectURL(url), 60_000)

  const manquants = response.headers.get('X-Fichiers-Manquants')
  if (manquants) {
    window.alert(`Archive téléchargée, mais ces éléments sont introuvables sur le site : ${decodeURIComponent(manquants)}`)
  }
}

export function signalerErreurZip(err: unknown): void {
  console.error('Erreur de téléchargement :', err)
  window.alert(`Le téléchargement a échoué. ${err instanceof Error ? err.message : ''}`)
}
