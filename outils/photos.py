"""Télécharge une photo libre par plante depuis Wikimedia Commons (via l'image
principale de l'article Wikipédia) et écrit photos.js avec auteur et licence.

Usage : python outils/photos.py   (depuis le dossier du projet)
"""
import json, re, sys, time, urllib.error, urllib.parse, urllib.request
from pathlib import Path

RACINE = Path(__file__).resolve().parent.parent
UA = {"User-Agent": "HerbierApp/0.1 (application personnelle, non commerciale)"}

# id de la plante -> titre de l'article Wikipédia (fr)
ARTICLES = {
    "thym": "Thym commun", "camomille": "Matricaire camomille", "melisse": "Mélisse officinale",
    "menthe": "Menthe poivrée", "ortie": "Grande ortie", "sureau": "Sureau noir",
    "millepertuis": "Millepertuis perforé", "aubepine": "Aubépine monogyne",
    "valeriane": "Valériane officinale", "tilleul": "Tilleul à petites feuilles",
    "lavande": "Lavande vraie", "romarin": "Romarin", "sauge": "Sauge officinale",
    "souci": "Souci officinal", "pissenlit": "Pissenlit", "plantain": "Plantain lancéolé",
    "achillee": "Achillée millefeuille", "reine-des-pres": "Reine-des-prés",
    "fenouil": "Fenouil commun", "prele": "Prêle des champs", "guimauve": "Guimauve officinale",
    "bouillon-blanc": "Molène bouillon-blanc", "mauve": "Mauve sylvestre", "cassis": "Cassis (plante)",
}
# Ajoute les plantes des fichiers data-libres-*.js (champ « wiki »)
for _f in sorted(RACINE.glob("data-libres-*.js")):
    for _id, _wiki in re.findall(r'\{ id: "([^"]+)", wiki: "([^"]+)"', _f.read_text(encoding="utf-8")):
        ARTICLES.setdefault(_id, _wiki)
# Pour forcer un fichier Commons précis : id -> "Fichier.jpg"
FORCER = {
    "thym": "Thymus_vulgaris_Paludi_01.jpg",
    "bouillon-blanc": "Great_Mullein_(Verbascum_thapsus)_-_geograph.org.uk_-_1471894.jpg",
    "cassis": "Ribes-nigrum.JPG",
    "pissenlit": "Paardenbloem_(Taraxacum_officinale)_06.JPG",
    "astragale": "Tragacantha1.JPG",
    "capucine": "Tropaeolum_majus_flower_(1).jpg",
    "queue-cerise": "Cherries_With_Stems_(Unsplash).jpg",
    "reglisse": "Illustration_Glycyrrhiza_glabra0.jpg",
    "sauges-autres": "Salvia_lavandulifolia.jpg",
    "guar": "Cyamopsis_tetragonoloba_(4663783848).jpg",
}
# Les photos déjà téléchargées ne sont pas refaites ; pour en forcer une, l'ajouter ci-dessus
FORCER_SEULEMENT_SI_ABSENT = {"thym", "pissenlit", "bouillon-blanc", "cassis"}


def lire(url, essais=6):
    for i in range(essais):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code != 429 or i == essais - 1:
                raise
            attente = int(e.headers.get("Retry-After") or 0) or 5 * (i + 1)
            print(f"   (limite atteinte, attente {attente} s)")
            time.sleep(attente)


def get_json(url, params):
    return json.loads(lire(url + "?" + urllib.parse.urlencode(params)))


def sans_html(t):
    return re.sub(r"\s+", " ", re.sub(r"<[^>]+>", "", t or "")).strip()


def image_principale(titre):
    d = get_json("https://fr.wikipedia.org/w/api.php", {
        "action": "query", "format": "json", "titles": titre, "redirects": 1,
        "prop": "pageimages", "piprop": "name", "pilicense": "free"})
    page = next(iter(d["query"]["pages"].values()))
    return page.get("pageimage")


def infos_commons(fichier):
    d = get_json("https://commons.wikimedia.org/w/api.php", {
        "action": "query", "format": "json", "titles": "File:" + fichier,
        "prop": "imageinfo", "iiprop": "url|extmetadata", "iiurlwidth": 900})
    page = next(iter(d["query"]["pages"].values()))
    ii = page["imageinfo"][0]
    m = ii.get("extmetadata", {})
    return {
        "url": ii.get("thumburl") or ii["url"],
        "page": ii["descriptionurl"],
        "auteur": sans_html(m.get("Artist", {}).get("value")) or "Auteur inconnu",
        "licence": sans_html(m.get("LicenseShortName", {}).get("value")) or "Voir la page",
        "licenceUrl": m.get("LicenseUrl", {}).get("value", ""),
    }


def main():
    (RACINE / "images").mkdir(exist_ok=True)
    sortie = RACINE / "photos.js"
    resultat = {}
    if sortie.exists():
        txt = sortie.read_text(encoding="utf-8")
        resultat = json.loads(txt[txt.index("{"):txt.rindex("}") + 1])
    for pid, titre in ARTICLES.items():
        if pid in resultat and (RACINE / resultat[pid]["src"]).exists() and (
                pid not in FORCER or pid in FORCER_SEULEMENT_SI_ABSENT or resultat[pid]["fichier"] == FORCER[pid]):
            continue
        try:
            fichier = FORCER.get(pid) or image_principale(titre)
            if not fichier:
                print(f"!! {pid}: pas d'image libre"); continue
            info = infos_commons(fichier)
            ext = Path(urllib.parse.urlparse(info["url"]).path).suffix.lower() or ".jpg"
            local = f"images/{pid}{ext}"
            (RACINE / local).write_bytes(lire(info["url"]))
            resultat[pid] = {"src": local, "fichier": fichier, **{k: info[k] for k in ("page", "auteur", "licence", "licenceUrl")}}
            print(f"ok {pid}: {fichier} [{info['licence']}]")
            time.sleep(2)
        except Exception as e:
            print(f"!! {pid}: {e}", file=sys.stderr)
    sortie.write_text(
        "// Généré par outils/photos.py — photos Wikimedia Commons\nwindow.PHOTOS = "
        + json.dumps(resultat, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")


if __name__ == "__main__":
    main()
