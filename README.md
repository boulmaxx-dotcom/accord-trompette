# Accord Trompette

Une appli pour apprendre la trompette : les notes défilent, l'écran montre les pistons, le micro écoute et corrige. Même principe qu'[Accord](https://github.com/boulmaxx-dotcom/accord-piano) (piano) et [Accord Guitare](https://github.com/boulmaxx-dotcom/accord-guitare).

![Des notes qui défilent au-dessus des trois pistons](captures/jeu.png)

**Y jouer : https://boulmaxx-dotcom.github.io/accord-trompette/** (rien à installer ; sur iPhone et iPad, « Partager » puis « Sur l'écran d'accueil »).

## Ce qu'elle fait

- **Pistons** : une couleur par doigté, et les trois pistons en grand en bas de l'écran.
- **Lèvres** : les mêmes pistons donnent plusieurs notes. L'escalier les montre toutes, du grave à l'aigu, avec celle qu'il faut et celle qui sort.
- **Correction** : l'appli distingue une erreur de lèvres (« Plus haut », « Plus bas ») d'une erreur de doigts (« Pistons »). La bille blanche suit la hauteur du son.
- **Trois modes** : *Attente* s'arrête jusqu'à la bonne note, *Suivi* va à votre allure, *Tempo* défile et mesure l'avance et le retard.
- **Deux affichages** : *Couloir*, plus la barre est haute plus la note est aiguë, ou *Portée*, comme sur une partition.
- **Débuter** (premier son), **Doigtés** (31 notes), **Accordeur**, boucle, tempo de 30 à 150 %, morceau plus grave ou plus aigu.
- Sans trompette, on appuie sur les pistons à l'écran.

## Le principe

Une trompette n'a que trois pistons, donc huit combinaisons, pour plus de trente notes. Le reste se fait avec les lèvres et l'air : sans aucun piston, on peut sortir un Do, un Sol, un autre Do, un Mi… Un débutant peut donc avoir les bons doigts et la mauvaise note, sans comprendre pourquoi.

L'appli répond à deux questions à chaque note : **quels pistons ?** et **plus haut ou plus bas ?**

![L'appli demande de monter : les doigts sont bons, le son est trop grave](captures/plus-haut-iphone.png)

| À l'écran | Ce que ça veut dire |
|---|---|
| Barre rouge | la note qui la touche est à jouer maintenant |
| Couleur d'une note | son doigté ; même couleur, mêmes pistons |
| Trois ronds sur la note | les pistons 1, 2, 3 ; plein = appuyé |
| Hauteur de la barre | plus elle est haute, plus la note est aiguë |
| Bille | le son que le micro entend ; verte quand c'est juste |
| Escalier, en bas à droite | toutes les notes possibles avec ces pistons ; vert = juste, rouge = ce qui sort par erreur |

## Comment s'en servir

1. Ouvrir le site, puis le menu ☰ sur téléphone. Toucher « Trompette » et autoriser le micro.
2. Poser le téléphone à un mètre environ, à côté du pavillon.
3. Commencer par « Première note tenue » en mode *Attente*, puis suivre les exercices dans l'ordre.
4. À la fin, le bilan donne un score et dit quoi travailler : lèvres, doigts, tenue, justesse ou rythme.
5. Quand un morceau est propre en *Attente*, passer en *Tempo* à 60 %, puis accélérer.

## Comment ça marche, de la trompette à l'écran

1. **Le micro** capte le son. Il est analysé dans le navigateur, sur l'appareil : l'appli ne l'enregistre pas et ne l'envoie nulle part.
2. **La hauteur** : un son de trompette est une onde qui se répète. L'appli mesure le temps entre deux répétitions, plusieurs dizaines de fois par seconde, et en déduit la note.
3. **Le début d'une note** : elle le repère après un silence, à un changement de hauteur, ou à un coup de langue, qui fait un petit creux dans le volume.
4. **La comparaison** avec la note attendue. Juste, le morceau avance. Fausse, l'appli regarde si cette note est possible avec les bons pistons. Si oui, ce sont les lèvres : « Plus haut » ou « Plus bas ». Sinon, ce sont les doigts : « Pistons ».

La trompette la plus courante est en Si♭ : quand on joue un Do, un piano entend un Si♭. L'appli fait la conversion et affiche toujours la note du trompettiste. Il y a un réglage pour la trompette en Ut.

**Ses limites.** Le micro ne voit pas les doigts : l'appli les déduit de la note. Elle a été réglée avec des sons de trompette enregistrés, et pas encore avec une vraie trompette dans une vraie pièce.

## Comment elle a été faite

1. **Départ** : l'appli de piano Accord et l'appli de guitare, pour le défilement, le son, les modes et la version téléphone.
2. **Ce qui est propre à la trompette** : les pistons, l'escalier des lèvres, les 31 doigtés contrôlés sur un tableau publié, et une nouvelle écoute, plus simple que celle du piano parce que la trompette ne joue qu'une note à la fois.
3. **Réglage** : un faux micro joue des sons de trompette dans l'appli, avec des fausses notes, des bruits, de l'écho, un son faible ou saturé. On compte ce qui est reconnu et on corrige.
4. **Contrôle** de l'affichage en taille d'ordinateur et de téléphone.

Le code a été écrit avec Claude, une IA, à partir des demandes du propriétaire du dépôt. Le détail, avec les chiffres et ce qui a échoué, est dans [JOURNAL.md](JOURNAL.md).

## Comment elle est publiée

Il n'y a ni serveur ni base de données : le site est une page web et quelques fichiers. Dès qu'un changement arrive sur la branche `main` de ce dépôt, GitHub remet le site à jour en une ou deux minutes. L'appli déjà installée se met à jour seule à l'ouverture. Les scores et les morceaux importés restent dans le navigateur de chacun.

| Fichier | Contenu |
|---|---|
| [`index.html`](index.html) | toute l'appli |
| [`morceaux`](morceaux) | les morceaux ajoutés au dépôt |
| [`sons`](sons) | les sons de trompette |
| [`essais`](essais) | le faux micro et les contrôles |
| [`AGENTS.md`](AGENTS.md) | guide technique pour modifier l'appli |
| [`JOURNAL.md`](JOURNAL.md) | historique, raisons des choix, points ouverts |

## Ajouter un morceau

Pour soi : « Importer » un fichier MIDI. Il reste dans ce navigateur.

Pour tout le monde, dans ce dépôt : déposer le fichier `.mid` ou `.json` dans [`morceaux`](morceaux), et ajouter une ligne à [`morceaux/catalogue.json`](morceaux/catalogue.json). Le site se met à jour en une ou deux minutes. Pas de mélodie protégée : le dépôt est public.

## Modifier l'appli

Il n'y a rien à compiler. Lire d'abord [AGENTS.md](AGENTS.md), qui explique le code à une personne ou à une IA. Modifier directement ce dépôt demande d'y être invité par son propriétaire (*Settings*, *Collaborators*) ; sans invitation, GitHub lui propose le changement.

## Sons

Trompette : échantillons de [tonejs-instruments](https://github.com/nbrosowsky/tonejs-instruments), licence [CC-BY 3.0](https://creativecommons.org/licenses/by/3.0/), raccourcis, réaccordés et convertis en mono.
