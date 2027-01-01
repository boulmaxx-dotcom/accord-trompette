# Journal

## 1er janvier 2027 : élan du défilement

- **Demande** : en faisant défiler les notes à la main, un grand coup doit continuer tout seul, selon sa force, au lieu de recommencer vingt fois pour traverser le morceau. Demandé sans préciser l'appli : fait au piano, à la guitare et à la trompette le même jour.
- **Cause** : le défilement s'arrêtait net quand le doigt se levait. Au pavé tactile, l'élan du Mac était suivi, mais trop court pour un long morceau.
- **Fait** : lâché en mouvement, le défilement continue et ralentit. Geste doux, petit élan ; grand coup (3,5 px/ms), tout le morceau. Poser le doigt arrête tout. Immobiliser le doigt avant de le lever : pas d'élan. Si ça jouait, ça reprend à la fin de l'élan. Au pavé tactile et à la molette, les gestes rapides sont amplifiés ; les lents restent exacts.
- **Corrigé au passage** : arriver au bout du morceau en défilant pendant le jeu relançait tout depuis le début avec le pavé tactile ; maintenant ça s'arrête au bout.
- **Vérifié** : `essais/elan.js`, nouveau, sur un morceau de 600 temps : téléphone couché et debout (toucher), ordinateur (souris et pavé tactile simulés). **Pas vérifié** : un vrai iPhone, un vrai pavé tactile. Si c'est trop ou pas assez sensible : `launch` (doigt, souris) et `wheelGain` (pavé tactile).

## 27 décembre 2026 : boucle A-B sur téléphone

**Demande** : pouvoir poser les points A et B sur le téléphone, comme dans Accord piano le même jour.

- **Cause** : sur téléphone, A, B et Boucle étaient dans le menu ☰, qui recouvre la partition, et la ligne de texte qui confirme les points est masquée dans ce format.
- **Fait** : A, B et ⟲ sont dans la barre du téléphone, à côté du tempo. Un point posé s'allume, et la barre du haut affiche les mesures de la boucle (« boucle 3 à 4 »). Téléphone debout, la barre passe sur deux lignes au lieu de déborder. En jouant, rien de plus à l'écran : on met en pause pour poser un point.
- **Changé sur tous les écrans** : la mesure de fin annoncée était parfois la suivante, c'est corrigé ; poser A quand la boucle est coupée commence une nouvelle boucle au lieu de garder l'ancien B.
- **Vérifié** avec `essais/boucle.js`, nouveau : retours de B vers A en Écouter, Attente, Suivi et Tempo, téléphone couché et debout, ordinateur ; `interface.js` passe aussi. **Pas vérifié** : un vrai téléphone, ni la boucle avec le micro.

## 26 décembre 2026 : ajout de « It's Been a Long, Long Time »

**Demande** : ajouter la musique « It's Been a Long, Long Time » (1945), sur laquelle Steve et Peggy dansent à la fin d'*Avengers: Endgame*.

**Ajouts dans `morceaux/` et `morceaux/catalogue.json`**

- **`It's Been a Long, Long Time`** (`Moyen`, 16 mesures à 74 BPM, Do réel / Ré écrit pour trompette en Si♭, du La grave au Do aigu) : la mélodie complète du refrain chanté par Kitty Kallen sur le disque de 1945, jouable dans un registre confortable et superposable à la partie chantée comme à l'accompagnement existant.
- **`It's Been a Long, Long Time (solo Harry James)`** (`Difficile`, 1 mesure de levée + 16 mesures à 79 BPM, La♭ réel / Si♭ écrit, du Ré au La♭ aigu) : le solo de trompette d'ouverture de Harry James qui ouvre la scène d'*Endgame*, avec sa levée et son phrasé swing.
- Relevés contrôlés par spectrogramme et vérifiés à l'oreille par superposition directe sur l'enregistrement original de 1945 (Harry James & His Orchestra, V-Disc 535 / Columbia 36838).

## 26 décembre 2026 : première version

**Demande** : une nouvelle appli, sur le principe d'Accord, pour apprendre la trompette.

**Choix**

- À la trompette, un doigté donne jusqu'à six notes selon les lèvres. L'appli montre donc deux choses : les pistons, et l'escalier des notes possibles. Une fausse note est classée « lèvres » si elle est possible avec les bons pistons, « pistons » sinon.
- Une couleur par doigté, la hauteur de la barre pour la hauteur du son.
- Tout est en note écrite pour trompette en Si♭. Réglage pour la trompette en Ut.
- Les premiers exercices partent du Sol à vide et contiennent des silences : les lèvres fatiguent vite. Le bilan rappelle de se reposer.
- Doigtés contrôlés contre un [tableau de MuseScore](https://musescore.com/articles/materials/trumpet/trumpet-fingering-chart), 31 notes sur 31.

**Écoute, ce qui a compté**

- Un échantillon de la banque de sons (`As3`) sonne en réalité une octave plus haut que son nom, et `C3` aussi. C'est l'écoute qui l'a montré, en refusant ces notes. `As3` est utilisé sous son vrai nom, `As4`. Vérifier les harmoniques avant d'ajouter un son.
- Un son tenu tremble : sur les enregistrements, le niveau baisse parfois de 2,5 fois avant de remonter, autant qu'un coup de langue doux. D'où deux seuils, selon que la note suivante est attendue ou non.

**Derniers essais au faux micro** (deux trompettes échantillonnées, avec et sans écho) : Attente et Suivi, 143 notes sur 144, aucune avance à tort ; 7 fausses notes sur 7 bien nommées, lèvres ou pistons, et 8 sur 8 avant le dernier réglage. Tempo, 18 sur 18 après ce réglage, 58 sur 58 avant. Réponse environ 0,24 s après le début du souffle, dont une part vient du faux micro.

**« It's Been a Long, Long Time » (accompagnement)**

- Demande : la musique de la danse de Steve et Peggy dans Avengers: Endgame. C'est l'enregistrement de Harry James de 1945, chanté par Kitty Kallen ([Wikipédia](https://en.wikipedia.org/wiki/It%27s_Been_a_Long,_Long_Time)). La mélodie (Jule Styne) est protégée et n'est pas dans le dépôt : la ligne est originale, faite avec les notes des accords.
- Grille recoupée entre [E-Chords](https://www.e-chords.com/chords/kitty-kallen/its-been-a-long-long-time) et deux relevés automatiques de Chordify ([1](https://chordify.net/chords/harry-james-and-his-orchestra-songs/it-s-been-a-long-long-time-2-chords), [2](https://chordify.net/chords/harry-james-songs/it-s-been-a-long-long-time-2-chords)). Le disque commence en La♭, puis passe en Do pour la partie chantée : c'est cette partie, 16 mesures à 74, écrite en Ré pour la trompette en Si♭.
- **Pas vérifié à l'oreille contre le disque** : l'emplacement exact des changements d'accord et le tempo sont à confirmer.

**README** complété à la demande : principe, mode d'emploi, fonctionnement de l'écoute, fabrication et publication, pour quelqu'un qui ne programme pas.

**Points ouverts**

- **Jamais essayé sur une vraie trompette**, ni sur un vrai iPhone. Un enregistrement réel serait le meilleur outil de réglage.
- Mélodies du domaine public écrites de mémoire, seulement contrôlées en nombre de temps (« Taps » : début recoupé avec une transcription). « Joyeux anniversaire » et les autres sont à écouter une fois avec « Écouter ».
- `LAG` (retard en Tempo) est réglé sur le faux micro.
