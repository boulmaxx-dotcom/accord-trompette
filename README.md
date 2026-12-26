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

## Ajouter un morceau

Pour soi : « Importer » un fichier MIDI. Il reste dans ce navigateur.

Pour tout le monde, dans ce dépôt : déposer le fichier `.mid` ou `.json` dans [`morceaux`](morceaux), et ajouter une ligne à [`morceaux/catalogue.json`](morceaux/catalogue.json). Le site se met à jour en une ou deux minutes. Pas de mélodie protégée : le dépôt est public.

## Modifier l'appli

Tout le code est dans [`index.html`](index.html), sans rien à compiler. [AGENTS.md](AGENTS.md) explique l'organisation, [JOURNAL.md](JOURNAL.md) dit ce qui a été fait, pourquoi, et ce qui reste ouvert.

## Sons

Trompette : échantillons de [tonejs-instruments](https://github.com/nbrosowsky/tonejs-instruments), licence [CC-BY 3.0](https://creativecommons.org/licenses/by/3.0/), raccourcis, réaccordés et convertis en mono.
