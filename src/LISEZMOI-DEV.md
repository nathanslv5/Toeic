# Sources de l'app TOEIC 785+

- `app.html` : code de l'app (HTML, CSS, JS). Contient le repère `/*DATA*/\n/*DATA2*/\n/*PICS*/` où sont injectées les données.
- `data.js`, `data2.js`, `data3.js`, `data4.js` : banque de questions (P1 à P7), vocabulaire, grammaire, pièges. La bonne réponse est toujours en premier dans chaque tableau ; les nouvelles questions s'ajoutent À LA FIN de chaque liste (le carnet d'erreurs référence les questions par partie + index).
- `pics.js` : illustrations SVG de la partie 1 (une fonction par index de P1).
- `build.py` : génère `index.html` (version Claude, avec sauvegarde dans le compte et voix de Claude) et `standalone/index.html` (version autonome GitHub Pages, sans Claude, avec service worker). `python3 build.py bump` incrémente la version du cache de `sw.js`.

Pour publier la version autonome : copier `standalone/index.html` et `standalone/sw.js` à la racine du dépôt.

Arborescence attendue par build.py : ces fichiers dans un dossier de travail, avec un sous-dossier `standalone/` contenant `sw.js` et `manifest.webmanifest`.

## Audio préenregistré (Listening P1 à P4)
- `gen_audio.py` génère un MP3 par unité de Listening avec **Kokoro v1.0** (voix neuronales libres, licence Apache 2.0) : voix américaines et britanniques, hommes et femmes, une voix différente par personnage, environ 1 s de pause après chaque lettre (A, B, C, D) et 2 s entre les réponses. Sortie : `audio/p1` … `audio/p4` + `audio/index.json` (fichier, accents, ordre des réponses de P1/P2).
- Le nom de chaque MP3 contient une empreinte du texte, des voix et des pauses : seuls les extraits nouveaux ou modifiés sont régénérés, les anciens sont supprimés. Pour tout régénérer, changer `GEN` dans le script.
- L'ordre des réponses est tiré une fois pour toutes par question (P1/P2) : l'app l'applique quand elle lit le MP3, pour que A, B, C, D correspondent à l'audio.
- Le workflow `.github/workflows/audio.yml` fait tout sur GitHub à chaque modification de `src/` : génération de l'audio manquant, `build.py`, copie de `standalone/index.html` et `sw.js` à la racine, commit, publication sur GitHub Pages. Lancement manuel possible depuis l'onglet Actions.
- Test local sans modèle : `python3 gen_audio.py . /tmp/audio --fake` (bips à la place des voix).
- Dans l'app : le MP3 est lu en priorité (réglage « Audio enregistré en priorité »), la synthèse vocale de l'appareil reste en secours (fichier absent, erreur de lecture, version Claude). Tout l'audio est mis en cache en arrière-plan pour le hors ligne (cache `toeic785-audio`, conservé quand la version de `sw.js` change).
