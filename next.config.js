/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
      },
      {
        protocol: 'https',
        hostname: 'i.ytimg.com',
      },
    ],
  },
  // Fichiers lus à l'exécution par les routes de téléchargement (ZIP) : à embarquer
  // explicitement, sinon ils manqueraient en production. Clé simple obligatoire :
  // Turbopack ignore sans prévenir une clé avec (?!...). Elle couvre aussi
  // /api/download/check, etc. (110 Mo chacune, sous la limite de Vercel).
  outputFileTracingIncludes: {
    '/api/download': ['./public/download/**/*', './public/render/**/*', './public/images/**/*'],
    '/api/download-package': ['./public/download/Claude-Code-Setup/**/*'],
  },
  // Anciennes capsules Claude Desktop, réunies en une seule page à ancres
  async redirects() {
    const guide = '/claude-code/tutorials/parcours/claude-desktop'
    return [
      { source: `${guide}/cd-install`, destination: `${guide}#cd-install`, permanent: true },
      { source: `${guide}/cd-config`, destination: `${guide}#cd-config`, permanent: true },
      { source: `${guide}/cd-extensions`, destination: `${guide}#cd-connecteurs`, permanent: true },
      { source: `${guide}/cd-first-prompt`, destination: `${guide}#cd-contexte`, permanent: true },
      { source: `${guide}/cd-projects`, destination: `${guide}#cd-projets`, permanent: true },
    ]
  },
  // Security headers
  async headers() {
    return [
      // ----------------------------------------------------------------
      // Zone de distribution QF-Studio (updater Tauri v2 + contenu)
      // Token de discretion GELE : ne JAMAIS changer (URL gravee dans le binaire)
      // ----------------------------------------------------------------
      {
        // Toute la zone : noindex (sans exposer le token dans robots.txt)
        source: '/7gOdepBMu5OY2QBKBcd7mGyA/qfstudio/:path*',
        headers: [
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
        ],
      },
      {
        // Manifeste updater : type JSON explicite + jamais en cache
        source: '/7gOdepBMu5OY2QBKBcd7mGyA/qfstudio/latest.json',
        headers: [
          { key: 'Content-Type', value: 'application/json; charset=utf-8' },
          { key: 'Cache-Control', value: 'no-cache, no-store, must-revalidate' },
        ],
      },
      {
        // Manifeste de contenu : type JSON explicite + jamais en cache
        source: '/7gOdepBMu5OY2QBKBcd7mGyA/qfstudio/inputs-manifest.json',
        headers: [
          { key: 'Content-Type', value: 'application/json; charset=utf-8' },
          { key: 'Cache-Control', value: 'no-cache, no-store, must-revalidate' },
        ],
      },
      {
        // Config feedback (kill-switch lu par l'app avant chaque envoi) :
        // jamais en cache pour pouvoir couper l'ingestion en un commit.
        source: '/7gOdepBMu5OY2QBKBcd7mGyA/qfstudio/feedback-config.json',
        headers: [
          { key: 'Content-Type', value: 'application/json; charset=utf-8' },
          { key: 'Cache-Control', value: 'no-cache, no-store, must-revalidate' },
        ],
      },
      {
        // Écriture Typst (31 Mo) : toujours téléchargée, jamais ouverte sur le site
        source: '/logiciels/ecriture-typst.html',
        headers: [
          { key: 'Content-Disposition', value: 'attachment; filename="ecriture-typst.html"' },
        ],
      },
      {
        // Scripts d'installation de la config (irm ... | iex, curl ... | bash) :
        // texte UTF-8 (sinon PowerShell 5.1 decode en Latin-1) et cache court.
        source: '/installer/:file*',
        headers: [
          { key: 'Content-Type', value: 'text/plain; charset=utf-8' },
          { key: 'Cache-Control', value: 'public, max-age=300' },
        ],
      },
      {
        // Relais vidéo des tuiles algébriques : la page téléchargée, ouverte en
        // fichier local, l'intègre pour lire YouTube. Il doit donc échapper à
        // X-Frame-Options (exclu de la règle générale ci-dessous).
        source: '/tuiles-algebriques/lecteur.html',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; frame-src https://www.youtube-nocookie.com"
          },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
      {
        source: '/((?!tuiles-algebriques/lecteur\\.html$).*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://cdn.jsdelivr.net https://cdnjs.cloudflare.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdn.jsdelivr.net https://cdnjs.cloudflare.com; img-src 'self' data: blob: https://img.youtube.com https://i.ytimg.com; font-src 'self' data: https://fonts.gstatic.com https://cdnjs.cloudflare.com https://fonts.googleapis.com https://cdn.jsdelivr.net; connect-src 'self' https://cdn.jsdelivr.net; frame-src 'self' blob: https://www.youtube-nocookie.com https://www.youtube.com; media-src 'self' blob:"
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block'
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin'
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()'
          }
        ]
      }
    ]
  },
}

module.exports = nextConfig
