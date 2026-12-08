# Sources de l'app TOEIC 785+

- `app.html` : code de l'app (HTML, CSS, JS). Contient le repère `/*DATA*/\n/*DATA2*/\n/*PICS*/` où sont injectées les données.
- `expl.js` : explications détaillées de chaque question (`EX['partie-index']` = une entrée par question : [pourquoi c'est juste, pourquoi l'option 2 est fausse, 3, 4], dans l'ordre des données). `exR()` développe les raisons courtes (« Nom. », « on : non. »…) en phrases complètes. L'app affiche : ta réponse et pourquoi elle est fausse, la bonne réponse et pourquoi, « À retenir » (P5/P6), puis les autres options. Toute nouvelle question doit avoir son entrée.
- `voc34.js` : réorganise VOC en 34 thématiques TOEIC (« 01 Emplois » … « 34 Maison & jardin ») + 8 listes transversales. Un mot seul = mot existant (traduction et progression conservées) ; « mot=traduction » = nouveau mot. Le script vérifie qu'aucun mot n'est perdu ni en double. Chargé après toutes les données.
- `data6.js` : extension des thèmes faibles (location de voiture, santé, investissements, impôts, météo, sorties, hôtel, déplacements) + questions de synonyme (P7) et d'intention (P4).
- `data7.js` (P3, P4, P6) et `data8.js` (P7) : extension pour 5 examens blancs complets sans répétition. Questions et corrections écrites ensemble (helpers A3/A4/A6/A7) ; les corrections vont dans `EXQ`, fusionné dans `EX` à la fin de `expl.js`.
- `data.js`, `data2.js`, `data3.js`, `data4.js`, `data5.js` : banque de questions (P1 à P7), vocabulaire, grammaire, pièges. La bonne réponse est toujours en premier dans chaque tableau ; les nouvelles questions s'ajoutent À LA FIN de chaque liste (le carnet d'erreurs référence les questions par partie + index).
- `pics.js` : illustrations SVG de la partie 1 (une fonction par index de P1).
- `build.py` : génère `index.html` (version Claude, avec sauvegarde dans le compte et voix de Claude) et `standalone/index.html` (version autonome GitHub Pages, sans Claude, avec service worker). `python3 build.py bump` incrémente la version du cache de `sw.js`.

Pour publier la version autonome : copier `standalone/index.html` et `standalone/sw.js` à la racine du dépôt.

Arborescence attendue par build.py : ces fichiers dans un dossier de travail, avec un sous-dossier `standalone/` contenant `sw.js` et `manifest.webmanifest`.

## Audio préenregistré (Listening, écrit, vocabulaire)
- `gen_audio.py` génère un MP3 par unité de Listening avec **Kokoro v1.0** (voix neuronales libres, licence Apache 2.0) : voix américaines et britanniques, hommes et femmes, une voix différente par personnage, environ 1 s de pause après chaque lettre (A, B, C, D) et 2 s entre les réponses. Sortie : `audio/p1` … `audio/p4` + `audio/index.json` (fichier, accents, ordre des réponses de P1/P2).
- Le nom de chaque MP3 contient une empreinte du texte, des voix et des pauses : seuls les extraits nouveaux ou modifiés sont régénérés, les anciens sont supprimés. Pour tout régénérer, changer `GEN` dans le script.
- L'ordre des réponses est tiré une fois pour toutes par question (P1/P2) : l'app l'applique quand elle lit le MP3, pour que A, B, C, D correspondent à l'audio.
- Le workflow `.github/workflows/audio.yml` fait tout sur GitHub à chaque modification de `src/` : génération de l'audio manquant, `build.py`, copie de `standalone/index.html` et `sw.js` à la racine, commit, publication sur GitHub Pages. Lancement manuel possible depuis l'onglet Actions.
- Test local sans modèle : `python3 gen_audio.py . /tmp/audio --fake` (bips à la place des voix).
- Dans l'app : le MP3 est lu en priorité (réglage « Audio enregistré en priorité »), la synthèse vocale de l'appareil reste en secours (fichier absent, erreur de lecture, version Claude). Tout l'audio est mis en cache en arrière-plan pour le hors ligne (cache `toeic785-audio`, conservé quand la version de `sw.js` change).
- Écrit : `p5/` (phrase complète avec la bonne réponse), `p6/` (texte complété), `p7/` (documents ; une nouvelle voix par DOCUMENT, une voix par personne dans les messageries). Dans l'app, le lecteur apparaît après la réponse en P5/P6 et dès l'affichage en P7, jamais en mode examen. `speakable()` adapte le texte écrit à l'oral (prix, horaires, étoiles, adresses web…).
- Vocabulaire : `v/` (un MP3 par mot, voix af_heart), listé dans `index.json` sous `w` ; le bouton haut-parleur du vocabulaire le lit en priorité.
- `data5.js` : extension de décembre (20 P2, 8 P3, 5 P4, 3 P7). Pour un nouveau fichier de données, l'ajouter dans `build.py` et dans `gen_audio.py`.
