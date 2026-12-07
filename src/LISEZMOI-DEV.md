# Sources de l'app TOEIC 785+

- `app.html` : code de l'app (HTML, CSS, JS). Contient le repère `/*DATA*/\n/*DATA2*/\n/*PICS*/` où sont injectées les données.
- `data.js`, `data2.js`, `data3.js`, `data4.js` : banque de questions (P1 à P7), vocabulaire, grammaire, pièges. La bonne réponse est toujours en premier dans chaque tableau ; les nouvelles questions s'ajoutent À LA FIN de chaque liste (le carnet d'erreurs référence les questions par partie + index).
- `pics.js` : illustrations SVG de la partie 1 (une fonction par index de P1).
- `build.py` : génère `index.html` (version Claude, avec sauvegarde dans le compte et voix de Claude) et `standalone/index.html` (version autonome GitHub Pages, sans Claude, avec service worker). `python3 build.py bump` incrémente la version du cache de `sw.js`.

Pour publier la version autonome : copier `standalone/index.html` et `standalone/sw.js` à la racine du dépôt.

Arborescence attendue par build.py : ces fichiers dans un dossier de travail, avec un sous-dossier `standalone/` contenant `sw.js` et `manifest.webmanifest`.

## Prochaine étape prévue : audio préenregistré
Générer un MP3 par unité de Listening (P1 à P4) avec une voix neuronale libre (Kokoro ou Piper), voix US/UK hommes et femmes, une voix par personnage, pauses après « A. », « B. »… Les ranger dans `audio/` et faire lire ces fichiers par l'app en priorité, avec la synthèse vocale de l'appareil en secours.
