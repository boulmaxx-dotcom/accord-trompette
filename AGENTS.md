# Accord Trompette : guide pour reprendre le projet

Appli de trompette : notes qui défilent, pistons à l'écran, écoute au micro, correction. À lire avant toute modification, avec [JOURNAL.md](JOURNAL.md). **Après chaque changement, mettre à jour JOURNAL.md**, et ce guide si l'architecture ou un réglage bouge.

## Règles

- Tout le code est dans `index.html` : HTML, CSS, JavaScript, sans dépendance ni compilation. Interface et commentaires en français.
- Tout ce qui arrive sur `main` est publié sur https://boulmaxx-dotcom.github.io/accord-trompette/ (`.github/workflows/pages.yml`).
- En jouant, seulement la trompette à l'écran (`html.focus`). Montrer les choses plutôt que les écrire : le joueur connaît mal les noms de notes.
- Tester en téléphone (844 × 390 et 390 × 844) et en ordinateur (1440 × 780).
- Dépôt public : aucune donnée personnelle, aucun enregistrement de quelqu'un, aucune mélodie ni paroles protégées.
- **Mémoire du navigateur : clés `trompette.*` seulement.** Les applis de piano (`accord.*`) et de guitare (`guitare.*`) partagent la même adresse github.io.

## Note écrite et note réelle

La trompette en Si♭ sonne un ton plus bas que ce qui est écrit. **Tout le code, les morceaux et l'affichage utilisent la note écrite**, en numéro MIDI (60 = Do grave, à vide). `snd(m)` donne la note réelle, pour le son ; `listenFrame` fait l'inverse au micro. `S.key` vaut -2 (Si♭) ou 0 (Ut).

## Fichiers

| Chemin | Rôle |
|---|---|
| `index.html` | toute l'appli |
| `morceaux/catalogue.json` | morceaux du dépôt : `id`, `t`, `lv`, `file` |
| `morceaux/*.json`, `*.mid` | les morceaux, chargés quand on les choisit |
| `sons/*.mp3` | trompette ; le nom du fichier est la note réelle |
| `essais/` | scripts d'essai |

Format : `{"t":"Titre","bpm":80,"meas":4,"notes":[[60,0,1],[62,1,1]]}`, soit `[note écrite de 54 à 84, début, durée]` en temps. En option : `m0` (levée, en temps), `lv`, `tip`. `checkSong` valide tout fichier reçu : un nouveau champ doit y être ajouté.

## Carte du code (chercher ces noms)

- **Trompette** : `FING` (doigtés), `OPEN` et `DROP` (notes naturelles, et de combien chaque doigté les baisse), `steps` (notes possibles avec un doigté), `FC` (couleurs ; rouge et vert sont réservés au jugement).
- **Morceaux** : `LESSONS`, `mel` (0 = silence), `build`, `EXO` (ceux rangés dans Exercices). `L.tr` = décalage choisi avec « Plus grave / Plus aigu ».
- **État** : `S` = réglages, `P` = partie (`pos`, `res[k]` par note : `ok`, `miss`, `wrong`, `held` durée tenue, `cents` justesse). Dans la console : `trompetteDebug`.
- **Moteur** : `update`, `hit` (note juste), `wrongNote` (décide lèvres ou pistons), `skipBefore`, `finish` (bilan), `touchNote` (jeu à l'écran).
- **Déplacement** : `dragStart` (glisser), `onWheel` (pavé tactile, molette), `stepMeas` (flèches). Élan : `launch` (doigt ou souris lâchés en mouvement, portée selon la vitesse), `flingStep` (à chaque image), `wheelGain` (pavé tactile amplifié quand il va vite). `fling` est annulé par `seek`, `setPlaying` et `stopDemo`.
- **Dessin** : `draw`, `bar` (couloir), `head` et `clef` (portée), `drawBall`, `drawValves` (pistons et escalier).
- **Recevoir** : `midiSong` (garde la piste de trompette ou la plus mélodique, et change d'octave au besoin), `checkSong`, `loadCatalog`.
- **Téléphone** : `applyMode`. Un nouveau réglage va dans `movable` et dans sa liste. La boucle A-B (`#loopSeg`, `loopUi`) reste dans la barre : elle se règle en regardant la partition.
- **Son**, **réveil de l'audio**, **mise à jour automatique** : repris d'Accord.

## Écoute

Une trompette ne joue qu'une note à la fois : la hauteur est suivie en continu (`yin`), sans les gabarits du piano.

1. `listenFrame` : hauteur et niveau à chaque image. Une note commence quand la hauteur est stable et nouvelle : après un silence, après un changement de hauteur (notes liées), ou après un coup de langue (`tongue`).
2. `heardNote` la compare à la partition. Suivi rejoint le joueur si deux notes de suite sont la suite du morceau.
3. `det.off` suit une trompette accordée un peu haut ou bas, à partir de trois notes justes. Le bilan utilise la vraie justesse.

| Réglage (`HW`) | Valeur | Rôle |
|---|---|---|
| `gate`, `noise` | 0,0015 et 4 | niveau minimal, absolu et par rapport au bruit de fond |
| `thr` | 0,2 | irrégularité admise de l'onde ; plus haut, des bruits passent pour des notes |
| `stable` | 0,045 s | durée avant d'accepter une note |
| `wrong` | 0,15 s | durée avant d'annoncer une fausse note : une attaque peut glisser |
| `tongue`, `shake` | 1,9 et 2,8 | creux de niveau qui fait une nouvelle note : au moment où elle est attendue, puis hors de ce moment |
| `LAG` | 0,08 s | retard retiré en Tempo, réglé sur le faux micro : **à revoir sur un vrai appareil** |

Limites : le micro ne voit pas les doigts. Une fausse note possible avec les bons pistons est donc toujours attribuée aux lèvres. Deux notes identiques sans coup de langue comptent pour une seule.

`trompetteDebug.hits` garde les 200 dernières notes et la décision prise.

## Essais

Il faut Node et Playwright avec Chromium, et `python3 -m http.server 8000` à la racine.

```
node essais/interface.js                     # tout ce qui se fait sans trompette, imports, accordeur, téléphone
node essais/boucle.js                        # boucle A-B : téléphone couché, debout, ordinateur, quatre modes
node essais/elan.js                          # élan du défilement : doigt, souris, pavé tactile ; un seul format : couché, debout ou ordinateur
node essais/micro.js ode attente faux 24     # faux micro : morceau, mode, cas, nombre de notes
```

Cas : `langue`, `lie`, `faux`, `bruit`, `haut`, `vibrato`, `doux`, `fort`. `SALLE=.3` ajoute l'écho d'une pièce, `LOG=1` affiche chaque décision, `SONS=dossier` fait jouer une autre trompette, par exemple celle de [midi-js-soundfonts](https://github.com/gleitz/midi-js-soundfonts). « Avances à tort » doit rester à 0. Le faux micro ne remplace pas une vraie trompette.
