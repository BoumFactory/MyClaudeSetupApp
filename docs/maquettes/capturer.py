"""Photographie les maquettes en WebP dans public/images/guides/<app>/<ecran>.webp.

Usage, depuis la racine du site :
    python docs/maquettes/capturer.py            tous les écrans
    python docs/maquettes/capturer.py claude     une application
    python docs/maquettes/capturer.py claude modes archiver

Demande Google Chrome et Pillow. Chaque Chrome a son profil temporaire et
s'arrête seul : la fenêtre Chrome de l'utilisateur n'est jamais touchée.
"""
import re
import shutil
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image

ICI = Path(__file__).resolve().parent
SORTIE = ICI.parents[1] / 'public' / 'images' / 'guides'
CHROME = next(p for p in (Path(r'C:/Program Files/Google/Chrome/Application/chrome.exe'),
                          Path(r'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe')) if p.exists())
LARGEUR, HAUTEUR = 1000, 620


def ecrans(app):
    source = (ICI / f'{app}.js').read_text(encoding='utf-8')
    source = source[source.index(f'APPS.{app} ='):]
    return re.findall(r"^    '?([a-z][a-z-]*)'?: \(\) =>", source, re.M)


def capturer(app, ecran):
    profil = Path(tempfile.mkdtemp(prefix='chrome-maquette-'))
    try:
        png = profil / 'ecran.png'
        subprocess.run([str(CHROME), '--headless=new', f'--user-data-dir={profil / "p"}', '--hide-scrollbars',
                        '--force-device-scale-factor=2', f'--window-size={LARGEUR},{HAUTEUR}', '--no-first-run',
                        f'--screenshot={png}', f'{(ICI / "maquettes.html").as_uri()}?app={app}&ecran={ecran}'],
                       timeout=60, check=True, capture_output=True)
        cible = SORTIE / app / f'{ecran}.webp'
        cible.parent.mkdir(parents=True, exist_ok=True)
        Image.open(png).convert('RGB').crop((0, 0, 2 * LARGEUR, 2 * HAUTEUR)).save(cible, quality=86, method=6)
        return f'{app}/{ecran} {cible.stat().st_size // 1024} Ko'
    finally:
        shutil.rmtree(profil, ignore_errors=True)


if __name__ == '__main__':
    apps = [sys.argv[1]] if len(sys.argv) > 1 else ['claude', 'codex']
    taches = [(a, e) for a in apps for e in (sys.argv[2:] or ecrans(a))]
    with ThreadPoolExecutor(4) as ex:
        for ligne in ex.map(lambda t: capturer(*t), taches):
            print(ligne)
